import { open, rm } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";
import { fetchWithSystemProxy } from "./network.js";

function parseSeriesUrl(value) {
  let url;
  try { url = new URL(String(value)); } catch { throw new Error("请输入有效的 Pixiv 系列链接。"); }
  const match = url.pathname.match(/^\/(?:en\/|ja\/|zh\/)?user\/(\d+)\/series\/(\d+)\/?$/);
  if (url.protocol !== "https:" || url.hostname !== "www.pixiv.net" || url.port || url.username || url.password || !match)
    throw new Error("请输入 pixiv.net 的漫画系列链接。");
  return { userId: match[1], seriesId: match[2] };
}

function cookieHeader(value) {
  const cookie = String(value || "").trim();
  if (cookie.length > 4096 || /[\r\n]/.test(cookie)) throw new Error("Pixiv Cookie 格式无效。");
  return cookie;
}

async function fetchPixivJson(pathname, cookie, signal) {
  let response;
  try {
    response = await fetchWithSystemProxy(`https://www.pixiv.net${pathname}`, {
      headers: { Referer: "https://www.pixiv.net/", ...(cookie ? { Cookie: cookie } : {}) },
      signal: signal ? AbortSignal.any([signal, AbortSignal.timeout(20000)]) : AbortSignal.timeout(20000), redirect: "error",
    });
  } catch { throw new Error("无法连接 Pixiv，请检查网络连接后重试。"); }
  if (!response.ok) throw new Error(`Pixiv 返回 ${response.status}，请检查登录状态或访问权限。`);
  if (!response.headers.get("content-type")?.includes("application/json"))
    throw new Error("Pixiv 返回了非数据页面，请检查登录状态。");
  const contentLength = Number(response.headers.get("content-length"));
  if (contentLength > 5 * 1024 * 1024) throw new Error("Pixiv 返回的数据过大。");
  const reader = response.body.getReader();
  let size = 0;
  const chunks = [];
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > 5 * 1024 * 1024) { await reader.cancel(); throw new Error("Pixiv 返回的数据过大。"); }
    chunks.push(value);
  }
  let data;
  try { data = JSON.parse(Buffer.concat(chunks).toString("utf8")); } catch { throw new Error("Pixiv 返回的数据无法解析。"); }
  if (data.error || !data.body) throw new Error("Pixiv 未提供该作品，请检查登录状态或访问权限。");
  return data.body;
}

function pixivImageCandidate(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.hostname !== "i.pximg.net" || url.port || url.username || url.password)
      return null;
    const ext = path.extname(url.pathname).slice(1).toLowerCase().replace("jpeg", "jpg");
    if (!["jpg", "png", "webp", "avif"].includes(ext)) return null;
    return { url, ext };
  } catch {
    return null;
  }
}

async function downloadPixivImage(candidate, filename, index, files, mediaDirectory, abortSignal) {
  const filepath = path.join(mediaDirectory, filename);
  let lastError;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    let retryable = true;
    let created = false;
    try {
      const response = await fetchWithSystemProxy(candidate.url, {
        headers: { Referer: "https://www.pixiv.net/" },
        redirect: "error",
        signal: AbortSignal.any([abortSignal, AbortSignal.timeout(20000)]),
      });
      if (!response.ok) {
        retryable = response.status === 429 || response.status >= 500;
        throw new Error(`Pixiv 返回 ${response.status}。`);
      }
      if (!response.headers.get("content-type")?.startsWith("image/")) {
        retryable = false;
        throw new Error("Pixiv 返回了无效图片。");
      }
      if (Number(response.headers.get("content-length")) > 30 * 1024 * 1024) {
        retryable = false;
        throw new Error("图片超过 30 MB。");
      }
      const file = await open(filepath, "wx");
      created = true;
      files.push(filename);
      let size = 0;
      try {
        for await (const chunk of response.body) {
          size += chunk.length;
          if (size > 30 * 1024 * 1024) {
            retryable = false;
            throw new Error("图片超过 30 MB。");
          }
          await file.writeFile(chunk);
        }
      } finally {
        await file.close();
      }
      if (!size) throw new Error("Pixiv 返回了空图片。");
      return;
    } catch (error) {
      if (created) await rm(filepath, { force: true });
      if (abortSignal.aborted) throw new Error("Pixiv 导入已取消。");
      lastError = error;
      if (!retryable || attempt === 1) break;
      await delay(700, undefined, { signal: abortSignal });
    }
  }
  const reason = lastError?.cause?.code || lastError?.message || "网络连接失败";
  throw new Error(`第 ${index + 1} 页下载失败（${reason}）。`);
}

export function registerPixivRoutes(app, mediaDirectory, setImportProgress = () => {}, libraryStore = null) {
  app.post("/api/pixiv/series", async (req, res, next) => {
    try {
      const { seriesId } = parseSeriesUrl(req.body?.url);
      const cookie = cookieHeader(req.body?.cookie);
      const page = Math.max(1, Math.min(1000, Number.parseInt(req.body?.page, 10) || 1));
      const body = await fetchPixivJson(`/ajax/series/${seriesId}?p=${page}`, cookie);
      const entries = body.page?.series;
      const thumbnails = body.thumbnails?.illust;
      if (!Array.isArray(entries) || !Array.isArray(thumbnails)) throw new Error("Pixiv 系列数据格式发生变化，请稍后重试。");
      const works = entries.map((entry) => {
        const id = String(entry.workId || "");
        const thumbnail = thumbnails.find((item) => String(item.id) === id);
        return { id, title: thumbnail?.title || `作品 ${id}`, pageCount: thumbnail?.pageCount || 0, unavailable: !thumbnail || Boolean(thumbnail.isMasked) };
      }).filter((entry) => /^\d+$/.test(entry.id));
      const total = Number(body.page.total) || works.length;
      res.json({ works, page, total, hasNext: entries.length > 0 && page * entries.length < total && !entries.some((entry) => Number(entry.order) === 1) });
    } catch (error) { next(error); }
  });

  app.post("/api/pixiv/import", async (req, res, next) => {
    const files = [];
    const abortController = new AbortController();
    const progressId = String(req.body?.progressId || "");
    const onClose = () => { if (!res.writableFinished) abortController.abort(); };
    res.on("close", onClose);
    try {
      const id = String(req.body?.id || "");
      if (!/^\d{1,20}$/.test(id)) return res.status(400).json({ error: "Pixiv 作品编号无效。" });
      const cookie = cookieHeader(req.body?.cookie);
      const workTitle = String(req.body?.title || "").trim().slice(0, 120);
      setImportProgress(progressId, { progress: 0, message: "正在读取 Pixiv 页面…", done: false });
      const pages = await fetchPixivJson(`/ajax/illust/${id}/pages`, cookie, abortController.signal);
      if (!Array.isArray(pages) || !pages.length) throw new Error("作品没有可用页面。");
      setImportProgress(progressId, { progress: 0, current: 0, total: pages.length, message: `准备下载 ${pages.length} 页…`, done: false });
      const imported = [];
      for (let index = 0; index < pages.length; index += 1) {
        if (abortController.signal.aborted) throw new Error("Pixiv 导入已取消。");
        const imageData = pages[index]?.urls || {};
        const candidates = [imageData.original, imageData.regular]
          .map(pixivImageCandidate)
          .filter((candidate, candidateIndex, all) => candidate && all.findIndex((item) => item.url.href === candidate.url.href) === candidateIndex);
        if (!candidates.length) throw new Error(`第 ${index + 1} 页没有可用图片地址。`);
        let importedFilename = "";
        let lastError;
        for (const candidate of candidates) {
          const filename = `${randomUUID().replaceAll("-", "")}.${candidate.ext}`;
          try {
            await downloadPixivImage(candidate, filename, index, files, mediaDirectory, abortController.signal);
            importedFilename = filename;
            break;
          } catch (error) {
            if (abortController.signal.aborted) throw error;
            lastError = error;
          }
        }
        if (!importedFilename)
          throw new Error(lastError?.message || `第 ${index + 1} 页原图与预览图均下载失败。`);
        imported.push({
          id: randomUUID(),
          url: `/api/media/${importedFilename}`,
          name: workTitle ? `${workTitle} · 第 ${index + 1} 页` : `第 ${index + 1} 页`,
          original: "",
          translation: "",
          narration: "",
          duration: 5,
          audioUrl: "",
          ...(workTitle ? { chapter: workTitle } : {}),
        });
        setImportProgress(progressId, {
          progress: Math.round((imported.length / pages.length) * 95),
          current: imported.length,
          total: pages.length,
          message: `正在下载 Pixiv 图片 ${imported.length} / ${pages.length} 页…`,
          done: false,
        });
      }
      setImportProgress(progressId, { progress: 100, current: imported.length, total: pages.length, message: "漫画页面已准备完成。", done: true });
      // 与章节导入一致：先存入漫画柜，用户再在柜里挑选要翻译的章节。
      const shelf = libraryStore
        ? await libraryStore.archivePages({
            pages: imported,
            source: "pixiv",
            requireTranslation: false,
            skipTranslated: true,
          })
        : null;
      res.json({ pages: imported, shelf, chapters: 1 });
    } catch (error) {
      setImportProgress(progressId, { progress: 0, message: error.message || "Pixiv 导入失败。", done: true });
      await Promise.all(files.map((filename) => rm(path.join(mediaDirectory, filename), { force: true })));
      next(error);
    } finally { res.off("close", onClose); }
  });
}
