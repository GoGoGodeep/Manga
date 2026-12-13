import express from "express";
import multer from "multer";
import { SaxesParser } from "saxes";
import { registerPixivRoutes } from "./pixiv.js";
import { createLibraryStore, registerLibraryRoutes } from "./library.js";
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { mkdir, open, readFile, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ensureLocalVision, localVisionInstalled, localVisionModel, localVisionRunning, localVisionUrl, stopLocalVision } from "./local-vision.js";
import { fetchWithSystemProxy } from "./network.js";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
try {
  process.loadEnvFile(path.join(ROOT, ".env"));
} catch (error) {
  if (error.code !== "ENOENT") console.error("读取 .env 失败：", error.message);
}
// 测试或迁移时可用 MANSU_DATA_DIR 指向独立数据目录，默认仍为仓库内 data。
const DATA_DIR = process.env.MANSU_DATA_DIR
  ? path.resolve(process.env.MANSU_DATA_DIR)
  : path.join(ROOT, "data");
const MEDIA_DIR = path.join(DATA_DIR, "media");
const JOB_DIR = path.join(DATA_DIR, "jobs");
const TEMP_DIR = path.join(DATA_DIR, "temp");
const PUBLIC_DIR = path.join(ROOT, "public");
const SETTINGS_FILE = path.join(DATA_DIR, "settings.json");
const app = express();
const jobs = new Map();
const importProgress = new Map();
function setImportProgress(id, update) {
  if (!/^[0-9a-f-]{36}$/i.test(String(id || ""))) return;
  importProgress.set(id, {
    ...(importProgress.get(id) || {}),
    ...update,
    expiresAt: Date.now() + 120000,
  });
}
const upload = multer({
  dest: TEMP_DIR,
  limits: { files: 80, fileSize: 30 * 1024 * 1024 },
  fileFilter(_req, file, done) {
    const supported = new Set([
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
      "image/avif",
    ]);
    done(
      supported.has(file.mimetype)
        ? null
        : new Error("只支持 JPG、PNG、WebP、GIF 和 AVIF 图片。"),
      supported.has(file.mimetype),
    );
  },
});

for (const directory of [MEDIA_DIR, JOB_DIR, TEMP_DIR]) {
  await mkdir(directory, { recursive: true });
}

const defaultSettings = {
  baseUrl: process.env.OPENAI_BASE_URL || "https://api.openai.com/v1",
  apiKey: process.env.OPENAI_API_KEY || "",
  visionProvider: process.env.VISION_PROVIDER || "cloud",
  visionModel: process.env.VISION_MODEL || "gpt-4.1-mini",
  ttsModel: process.env.TTS_MODEL || "gpt-4o-mini-tts",
  voice: process.env.TTS_VOICE || "alloy",
};

function normalizeBaseUrl(value) {
  return String(value || defaultSettings.baseUrl)
    .trim()
    .replace(/\/+$/, "");
}

async function readSettings() {
  try {
    const saved = JSON.parse(await readFile(SETTINGS_FILE, "utf8"));
    return {
      ...defaultSettings,
      ...saved,
      apiKey: saved.apiKey ?? defaultSettings.apiKey,
    };
  } catch {
    return { ...defaultSettings };
  }
}

async function saveSettings(settings) {
  const temporaryFile = `${SETTINGS_FILE}.${randomUUID()}.tmp`;
  await writeFile(temporaryFile, JSON.stringify(settings, null, 2), "utf8");
  await rename(temporaryFile, SETTINGS_FILE);
}

function publicSettings(settings) {
  return {
    baseUrl: settings.baseUrl,
    apiKey: settings.apiKey ? `••••${settings.apiKey.slice(-4)}` : "",
    visionProvider: settings.visionProvider,
    visionModel: settings.visionModel,
    ttsModel: settings.ttsModel,
    voice: settings.voice,
  };
}

function getFfmpegPath() {
  if (process.env.FFMPEG_PATH) return process.env.FFMPEG_PATH;
  try {
    return require("ffmpeg-static");
  } catch {
    return "ffmpeg";
  }
}

function runProcess(command, args, options = {}) {
  return new Promise((resolve, reject) => {
    const { onChild, ...spawnOptions } = options;
    const child = spawn(command, args, { windowsHide: true, ...spawnOptions });
    let stdout = "";
    let stderr = "";
    child.stdout?.on("data", (chunk) => {
      stdout += chunk.toString();
    });
    child.stderr?.on("data", (chunk) => {
      stderr += chunk.toString();
    });
    child.once("error", reject);
    child.once("close", (code, signal) => {
      if (code === 0) resolve({ stdout, stderr });
      else
        reject(
          new Error(
            stderr.trim() || `${command} 退出，代码 ${code ?? signal}。`,
          ),
        );
    });
    onChild?.(child);
  });
}

async function isFfmpegAvailable() {
  try {
    await runProcess(getFfmpegPath(), ["-version"]);
    return true;
  } catch {
    return false;
  }
}

// 漫画柜归档不设页数上限，大项目（含逐页译文）的归档请求可能远超 3 MB。
app.use(express.json({ limit: "32mb" }));
app.get("/api/import/progress/:id", (req, res) => {
  const progress = importProgress.get(req.params.id);
  if (!progress || progress.expiresAt < Date.now()) {
    importProgress.delete(req.params.id);
    return res.status(404).json({ error: "导入进度已结束。" });
  }
  const { expiresAt, ...visibleProgress } = progress;
  res.json(visibleProgress);
});
const libraryStore = createLibraryStore({ dataDirectory: DATA_DIR });
registerPixivRoutes(app, MEDIA_DIR, setImportProgress, libraryStore);
registerLibraryRoutes(app, libraryStore);
app.use("/assets", express.static(path.join(PUBLIC_DIR, "assets")));
app.use(express.static(PUBLIC_DIR));

app.get("/api/status", async (_req, res) => {
  const settings = await readSettings();
  const ffmpeg = await isFfmpegAvailable();
  const installedLocalVision = localVisionInstalled();
  const runningLocalVision = installedLocalVision ? await localVisionRunning() : false;
  res.json({
    configured: Boolean(settings.apiKey),
    visionConfigured: settings.visionProvider === "local" ? installedLocalVision : Boolean(settings.apiKey),
    localVisionInstalled: installedLocalVision,
    localVisionRunning: runningLocalVision,
    ffmpeg,
    platform: process.platform,
    // 能力标记：导入章节会先写入漫画柜。前端据此识别旧版服务。
    shelfImport: true,
    // 能力标记：本机模型支持在页面内启动/停止。前端据此识别旧版服务。
    localVisionControl: true,
  });
});

app.get("/api/vision", async (_req, res) => {
  const installed = localVisionInstalled();
  res.json({
    installed,
    running: installed ? await localVisionRunning() : false,
  });
});

app.post("/api/vision/start", async (_req, res) => {
  if (!localVisionInstalled()) {
    return res.status(400).json({ error: "本机视觉模型文件不完整，请检查 .runtime/vision。", installed: false, running: false });
  }
  try {
    await ensureLocalVision();
    return res.json({ installed: true, running: true });
  } catch (error) {
    return res.status(500).json({ error: error.message || "本机视觉模型启动失败。", installed: true, running: await localVisionRunning() });
  }
});

app.post("/api/vision/stop", async (_req, res) => {
  try {
    const result = await stopLocalVision();
    return res.json({ installed: localVisionInstalled(), running: result.running });
  } catch (error) {
    return res.status(500).json({ error: error.message || "停止本机视觉模型失败。" });
  }
});

app.get("/api/settings", async (_req, res) => {
  res.json(publicSettings(await readSettings()));
});

app.put("/api/settings", async (req, res) => {
  const current = await readSettings();
  const body = req.body || {};
  const submittedKey = String(body.apiKey || "").trim();
  const settings = {
    baseUrl: normalizeBaseUrl(body.baseUrl || current.baseUrl),
    apiKey: body.clearApiKey
      ? ""
      : submittedKey && !submittedKey.startsWith("••••")
        ? submittedKey
        : current.apiKey,
    visionProvider: body.visionProvider === "local" ? "local" : body.visionProvider === "cloud" ? "cloud" : current.visionProvider,
    visionModel: String(body.visionModel || current.visionModel).trim(),
    ttsModel: String(body.ttsModel || current.ttsModel).trim(),
    voice: String(body.voice || current.voice).trim(),
  };
  await saveSettings(settings);
  res.json(publicSettings(settings));
});

const languageNames = { ja: "日本語", ko: "한국어", zh: "中文", en: "English" };
const languageAliases = { zh: ["zh", "zh-hk"], en: ["en"] };
const chineseTitleLocales = ["zh", "zh-cn", "zh-hans", "zh-sg", "zh-hk", "zh-tw"];
const titleTranslationCache = new Map();
function mangaDexLanguages(language) {
  return languageAliases[language] || [language];
}

function chineseLocalizedText(localized) {
  if (!localized || typeof localized !== "object") return "";
  const entries = Object.entries(localized);
  for (const locale of chineseTitleLocales) {
    const value = localized[locale] || localized[locale.replaceAll("-", "_")];
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return entries.find(([locale, value]) => /^zh(?:[-_]|$)/i.test(locale) && typeof value === "string" && value.trim())?.[1]?.trim() || "";
}

function chineseMangaTitle(attributes) {
  const title = chineseLocalizedText(attributes.title);
  if (title) return title;
  for (const alternate of attributes.altTitles || []) {
    const alternateTitle = chineseLocalizedText(alternate);
    if (alternateTitle) return alternateTitle;
  }
  return "";
}

function mangaGenres(attributes, language) {
  const commonGenres = {
    Action: "动作",
    Adventure: "冒险",
    Comedy: "喜剧",
    Drama: "剧情",
    Fantasy: "奇幻",
    "Girls' Love": "百合",
    "Boys' Love": "耽美",
    Historical: "历史",
    Horror: "恐怖",
    Mystery: "悬疑",
    Psychological: "心理",
    Romance: "恋爱",
    "Sci-Fi": "科幻",
    "Slice of Life": "日常",
    Sports: "运动",
    Supernatural: "超自然",
    Thriller: "惊悚",
  };
  return [...new Set((attributes.tags || [])
    .filter((tag) => ["genre", "theme"].includes(tag.attributes?.group))
    .map((tag) => {
      const names = tag.attributes?.name || {};
      return chineseLocalizedText(names) || commonGenres[names.en] || names.en || names[language] || Object.values(names)[0] || "";
    })
    .filter(Boolean))];
}

async function translateMangaTitles(items) {
  const untranslated = items.filter((item) => !item.titleIsChinese && item.originalTitle);
  if (!untranslated.length) return;
  let settings;
  try {
    settings = await readSettings();
  } catch {
    return;
  }
  if (settings.visionProvider !== "local" && !settings.apiKey) return;
  const pending = [...new Map(untranslated
    .filter((item) => !titleTranslationCache.has(item.originalTitle))
    .map((item) => [item.originalTitle, item])).values()];
  for (let offset = 0; offset < pending.length; offset += 40) {
    const batch = pending.slice(offset, offset + 40);
    try {
      const response = await callChatCompletion(settings, [{
        role: "user",
        content: `请把以下漫画作品名翻译成自然、易识别的简体中文。保留专名和系列信息，不要增加解释。按输入顺序返回 JSON，格式为 {"translations":[{"id":"0","title":"中文作品名"}]}。\n${JSON.stringify(batch.map((item, index) => ({ id: String(index), title: item.originalTitle })))}`,
      }], { json: true });
      let parsed = JSON.parse(response.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, ""));
      parsed = unwrapModelResult(parsed);
      if (!parsed) continue;
      const translations = Array.isArray(parsed.translations) ? parsed.translations : Array.isArray(parsed.items) ? parsed.items : [];
      translations.forEach((entry, index) => {
        const row = typeof entry === "string" ? { id: String(index), title: entry } : entry;
        const id = Number(row?.id);
        const source = batch[Number.isInteger(id) && id >= 0 && id < batch.length ? id : index];
        const title = readModelText(row?.title, row?.translation, row?.translatedTitle, row?.translated_title);
        if (source && title) titleTranslationCache.set(source.originalTitle, title);
      });
    } catch {
      // Keep the original title if the configured translation model is unavailable.
    }
  }
  for (const item of untranslated) {
    const translated = titleTranslationCache.get(item.originalTitle);
    if (translated) item.title = translated;
  }
}

async function mangaDex(pathname, query = {}) {
  const url = new URL(`https://api.mangadex.org${pathname}`);
  for (const [key, value] of Object.entries(query)) {
    if (Array.isArray(value))
      value.forEach((item) => url.searchParams.append(key, item));
    else if (value != null) url.searchParams.set(key, value);
  }
  const response = await fetchWithSystemProxy(url, {
    headers: {
      "User-Agent": "MansuStudio/1.0 (local manga translation studio)",
    },
    signal: AbortSignal.timeout(25000),
  });
  if (!response.ok)
    throw new Error(`漫画源暂时无法访问（${response.status}），请稍后重试。`);
  if (!response.headers.get("content-type")?.includes("application/json"))
    throw new Error("漫画源要求浏览器验证，当前无法通过接口访问。请稍后重试或导入本地图片。");
  return response.json();
}

function selectLocalizedText(object, language = "zh") {
  return (
    object?.[language] || object?.["en"] || Object.values(object || {})[0] || ""
  );
}

app.get("/api/daily-manga", async (req, res, next) => {
  try {
    const language = String(req.query.language || "ja").toLowerCase();
    if (!languageNames[language])
      return res.status(400).json({ error: "暂不支持该原作语言。" });
    const now = new Date();
    const day = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit",
    }).format(now);
    const start = new Date(`${day}T00:00:00+08:00`);
    const startUtc = start.toISOString().slice(0, 19);
    async function getDailyChapters() {
      const pageSize = 100;
      const chapters = [];
      for (let offset = 0; offset < 500; offset += pageSize) {
        const page = await mangaDex("/chapter", {
          limit: pageSize,
          offset,
          "originalLanguage[]": mangaDexLanguages(language),
          "contentRating[]": ["safe", "suggestive"],
          "includes[]": ["manga"],
          publishAtSince: startUtc,
          includeFuturePublishAt: "0",
          includeEmptyPages: "0",
          includeExternalUrl: "0",
          includeUnavailable: "0",
          "order[publishAt]": "desc",
        });
        const items = Array.isArray(page.data) ? page.data : [];
        chapters.push(...items);
        if (items.length < pageSize || offset + items.length >= Number(page.total || 0)) break;
      }
      return chapters;
    }
    const [feedResult, chapterResult] = await Promise.allSettled([
      (async () => {
        if (language !== "ja") return [];
        const response = await fetchWithSystemProxy("https://shonenjumpplus.com/rss", {
          signal: AbortSignal.timeout(20000),
        });
        if (!response.ok) throw new Error(`少年 Jump＋ 返回 ${response.status}`);
        const xml = await response.text();
        const parser = new SaxesParser();
        const entries = [];
        let item = null;
        let tag = "";
        parser.on("opentag", (node) => {
          if (node.name === "item") item = {};
          if (!item) return;
          tag = node.name;
          if (tag === "enclosure") item.coverUrl = node.attributes.url;
        });
        const append = (text) => {
          if (item && ["title", "link", "pubDate", "author", "description"].includes(tag))
            item[tag] = (item[tag] || "") + text;
        };
        parser.on("text", append);
        parser.on("cdata", append);
        parser.on("closetag", (node) => {
          if (node.name === "item") {
            entries.push(item);
            item = null;
          }
          tag = "";
        });
        parser.write(xml).close();
        return entries.filter((entry) => {
          const published = Date.parse(entry.pubDate);
          return Number.isFinite(published) && published >= start.getTime() && published <= now.getTime() &&
            /^https:\/\/shonenjumpplus\.com\/episode\/\d+$/.test(entry.link || "");
        }).map((entry) => ({
          id: entry.link, title: entry.description || entry.title, originalTitle: entry.description || entry.title, titleIsChinese: false, genres: [], chapterTitle: entry.title,
          description: entry.author || "", coverUrl: entry.coverUrl || "", language: "ja",
          chapterLanguage: "ja", source: "少年 Jump＋", publishedAt: new Date(entry.pubDate).toISOString(),
          rawUrl: entry.link, official: true,
        }));
      })(),
      getDailyChapters(),
    ]);
    const official = feedResult.status === "fulfilled" ? feedResult.value : [];
    const chapters = chapterResult.status === "fulfilled" ? chapterResult.value : [];
    const latestByManga = new Map();
    for (const chapter of chapters) {
      const manga = chapter.relationships.find((relation) => relation.type === "manga");
      const published = Date.parse(chapter.attributes.publishAt);
      if (!manga?.attributes || latestByManga.has(manga.id) || !chapter.attributes.pages ||
          !Number.isFinite(published) || published < start.getTime() || published > now.getTime()) continue;
      const attributes = manga.attributes;
      const chineseTitle = chineseMangaTitle(attributes);
      const originalTitle = selectLocalizedText(attributes.title, language);
      latestByManga.set(manga.id, {
        id: manga.id, title: chineseTitle || originalTitle, originalTitle,
        titleIsChinese: Boolean(chineseTitle), genres: mangaGenres(attributes, language),
        description: selectLocalizedText(attributes.description, "en"), coverUrl: "",
        language: attributes.originalLanguage, availableLanguages: attributes.availableTranslatedLanguages || [],
        rawUrl: attributes.links?.raw || "", sourceUrl: `https://mangadex.org/title/${manga.id}`,
        chapterId: chapter.id, chapterTitle: chapter.attributes.title || (chapter.attributes.chapter ? `第 ${chapter.attributes.chapter} 话` : "最新章节"),
        chapterLanguage: chapter.attributes.translatedLanguage, pages: chapter.attributes.pages,
        publishedAt: chapter.attributes.publishAt, source: "MangaDex",
      });
    }
    if (latestByManga.size) {
      try {
        const mangaIds = [...latestByManga.keys()];
        for (let index = 0; index < mangaIds.length; index += 100) {
          const covers = await mangaDex("/manga", {
            "ids[]": mangaIds.slice(index, index + 100), limit: 100, "includes[]": ["cover_art"],
            "contentRating[]": ["safe", "suggestive"],
          });
          for (const manga of covers.data) {
            const cover = manga.relationships.find((relation) => relation.type === "cover_art");
            if (cover?.attributes?.fileName && latestByManga.has(manga.id))
              latestByManga.get(manga.id).coverUrl = `https://uploads.mangadex.org/covers/${manga.id}/${cover.attributes.fileName}.256.jpg`;
          }
        }
      } catch {
        // The chapter list remains usable if cover artwork cannot be fetched.
      }
    }
    const warnings = [];
    if (feedResult.status === "rejected") warnings.push("少年 Jump＋ 暂时不可用");
    if (chapterResult.status === "rejected") warnings.push("MangaDex 暂时不可用");
    const results = [...official, ...latestByManga.values()].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
    await translateMangaTitles(results);
    res.json({ date: day, results, warnings, mangaDexLimit: 500 });
  } catch (error) {
    next(error);
  }
});

app.post("/api/search", async (req, res, next) => {
  try {
    const query = String(req.body?.query || "").trim();
    const language = String(req.body?.language || "ja").toLowerCase();
    if (!query) return res.status(400).json({ error: "请输入漫画名称。" });
    if (!languageNames[language])
      return res.status(400).json({ error: "暂不支持该原版语言。" });
    const data = await mangaDex("/manga", {
      title: query,
      limit: 20,
      offset: 0,
      "includes[]": ["cover_art"],
      "contentRating[]": ["safe", "suggestive"],
      "originalLanguage[]": mangaDexLanguages(language),
      "order[relevance]": "desc",
    });
    const results = data.data.map((item) => {
      const cover = item.relationships.find(
        (relationship) => relationship.type === "cover_art",
      );
      const fileName = cover?.attributes?.fileName;
      const attributes = item.attributes;
      const title = selectLocalizedText(attributes.title, language);
      return {
        id: item.id,
        title,
        description: selectLocalizedText(attributes.description, "en"),
        coverUrl: fileName
          ? `https://uploads.mangadex.org/covers/${item.id}/${fileName}.256.jpg`
          : "",
        language: attributes.originalLanguage,
        languageName:
          languageNames[attributes.originalLanguage] ||
          attributes.originalLanguage,
        availableLanguages: attributes.availableTranslatedLanguages || [],
        rawUrl: attributes.links?.raw || "",
        sourceUrl: `https://mangadex.org/title/${item.id}`,
      };
    });
    res.json({ results });
  } catch (error) {
    next(error);
  }
});

app.get("/api/manga/:id/chapters", async (req, res, next) => {
  try {
    const language = String(req.query.language || "ja").toLowerCase();
    const languages = mangaDexLanguages(language);
    // 章节列表按页取全：不因第一页 100 条而截断后续章节。
    const feed = [];
    const seen = new Set();
    const limit = 100;
    for (let offset = 0; offset < 5000; offset += limit) {
      const page = await mangaDex(
        `/manga/${encodeURIComponent(req.params.id)}/feed`,
        {
          limit,
          offset,
          "translatedLanguage[]": languages,
          "order[chapter]": "asc",
          "order[volume]": "asc",
          "includes[]": ["scanlation_group"],
          "contentRating[]": ["safe", "suggestive"],
        },
      );
      for (const item of page.data) {
        if (seen.has(item.id)) continue;
        seen.add(item.id);
        feed.push(item);
      }
      const total = Number(page.total);
      if (page.data.length < limit) break;
      if (Number.isFinite(total) && offset + limit >= total) break;
    }
    const chapters = feed.map((item) => ({
      id: item.id,
      title: item.attributes.title || "",
      chapter: item.attributes.chapter || "",
      pages: item.attributes.pages || 0,
      language: item.attributes.translatedLanguage,
      volume: item.attributes.volume || "",
      readableAt: `https://mangadex.org/chapter/${item.id}`,
    }));
    res.json({ chapters });
  } catch (error) {
    next(error);
  }
});

function safeMediaName(filename) {
  return /^[a-zA-Z0-9_-]+\.(?:jpe?g|png|webp|gif|avif|mp3|wav|m4a|srt|ass|mp4)$/i.test(
    filename,
  );
}

app.get("/api/media/:filename", async (req, res, next) => {
  try {
    if (!safeMediaName(req.params.filename))
      return res.status(400).json({ error: "文件名无效。" });
    res.sendFile(path.join(MEDIA_DIR, req.params.filename));
  } catch (error) {
    next(error);
  }
});

function mediaFilename(ext) {
  return `${randomUUID().replaceAll("-", "")}.${ext}`;
}

async function importUploadedFiles(files) {
  const pages = [];
  for (const file of files) {
    const ext = {
      "image/jpeg": "jpg",
      "image/png": "png",
      "image/webp": "webp",
      "image/gif": "gif",
      "image/avif": "avif",
    }[file.mimetype];
    if (!ext) continue;
    const filename = mediaFilename(ext);
    await rename(file.path, path.join(MEDIA_DIR, filename));
    const decodedName = Buffer.from(file.originalname, "latin1").toString(
      "utf8",
    );
    pages.push({
      id: randomUUID(),
      url: `/api/media/${filename}`,
      name: decodedName.includes("\uFFFD") ? file.originalname : decodedName,
      original: "",
      translation: "",
      narration: "",
      duration: 5,
      audioUrl: "",
    });
  }
  return pages;
}

app.post("/api/import", upload.array("files", 80), async (req, res, next) => {
  try {
    const files = (req.files || []).sort((a, b) =>
      a.originalname.localeCompare(b.originalname, undefined, {
        numeric: true,
        sensitivity: "base",
      }),
    );
    const pages = await importUploadedFiles(files);
    if (!pages.length)
      return res.status(400).json({ error: "没有可导入的图片。" });
    res.json({ pages });
  } catch (error) {
    next(error);
  } finally {
    for (const file of req.files || []) await rm(file.path, { force: true });
  }
});

function importError(status, message) {
  return Object.assign(new Error(message), { status });
}

async function fetchChapterInfo(chapterId) {
  if (!/^[0-9a-f-]{36}$/i.test(chapterId))
    throw importError(400, "章节编号无效。");
  const chapter = await mangaDex(`/at-home/server/${chapterId}`, {
    forcePort443: "true",
  });
  const filenames = chapter.chapter.data || [];
  if (!filenames.length) throw importError(404, "这个章节没有可用的原图。");
  return {
    baseUrl: chapter.baseUrl,
    hash: chapter.chapter.hash,
    filenames,
    dataSaver: chapter.chapter.dataSaver || [],
  };
}

async function downloadChapterImage(info, index, createdFiles, label = "", series = "") {
  let remoteName = info.filenames[index];
  async function fetchPage(kind, name, timeout) {
    const response = await fetchWithSystemProxy(
      `${info.baseUrl}/${kind}/${info.hash}/${encodeURIComponent(name)}`,
      { signal: AbortSignal.timeout(timeout) },
    );
    if (!response.ok || !response.headers.get("content-type")?.startsWith("image/"))
      throw new Error("图片不可用");
    return Buffer.from(await response.arrayBuffer());
  }
  let bytes;
  try {
    bytes = await fetchPage("data", remoteName, 6000);
  } catch {
    const saverName = info.dataSaver[index];
    if (!saverName)
      throw importError(502, `第 ${index + 1} 页下载失败，请稍后重试。`);
    try {
      bytes = await fetchPage("data-saver", saverName, 25000);
      remoteName = saverName;
    } catch {
      throw importError(502, `第 ${index + 1} 页下载失败，请稍后重试。`);
    }
  }
  if (bytes.byteLength > 30 * 1024 * 1024)
    throw importError(400, `第 ${index + 1} 页超过 30 MB，已停止下载。`);
  const ext = path
    .extname(remoteName)
    .slice(1)
    .toLowerCase()
    .replace("jpeg", "jpg");
  if (!["jpg", "png", "webp", "avif"].includes(ext))
    throw importError(400, `第 ${index + 1} 页的图片格式不支持。`);
  const filename = mediaFilename(ext);
  const file = await open(path.join(MEDIA_DIR, filename), "wx");
  createdFiles.push(filename);
  try {
    await file.writeFile(bytes);
  } finally {
    await file.close();
  }
  return {
    id: randomUUID(),
    url: `/api/media/${filename}`,
    name: label ? `${label} · 第 ${index + 1} 页` : `第 ${index + 1} 页`,
    original: "",
    translation: "",
    narration: "",
    duration: 5,
    audioUrl: "",
    ...(series ? { series: String(series).slice(0, 120) } : {}),
    ...(label ? { chapter: String(label).slice(0, 120) } : {}),
  };
}

async function downloadChapterPages(info, createdFiles, { label = "", series = "", onPage } = {}) {
  const pages = [];
  for (let index = 0; index < info.filenames.length; index += 4) {
    const batch = info.filenames.slice(index, index + 4);
    const downloads = await Promise.allSettled(
      batch.map((_, offset) =>
        downloadChapterImage(info, index + offset, createdFiles, label, series),
      ),
    );
    const failed = downloads.find((result) => result.status === "rejected");
    if (failed) throw failed.reason;
    pages.push(...downloads.map((result) => result.value));
    onPage?.(pages.length, info.filenames.length);
  }
  return pages;
}

/** 导入的章节先存进漫画柜（允许未翻译）；已有译文的同一章保持原样，避免覆盖。 */
function shelfImportedPages(pages, source = "import") {
  return libraryStore.archivePages({
    pages,
    source,
    requireTranslation: false,
    skipTranslated: true,
  });
}

app.post("/api/import/chapter", async (req, res, next) => {
  const createdFiles = [];
  const progressId = String(req.body?.progressId || "");
  try {
    setImportProgress(progressId, { progress: 0, message: "正在读取章节信息…", done: false });
    const info = await fetchChapterInfo(String(req.body?.chapterId || ""));
    setImportProgress(progressId, { progress: 0, current: 0, total: info.filenames.length, message: `准备下载 ${info.filenames.length} 页…`, done: false });
    const pages = await downloadChapterPages(info, createdFiles, {
      series: String(req.body?.seriesTitle || "").slice(0, 120),
      onPage: (done, total) =>
        setImportProgress(progressId, {
          progress: Math.round((done / total) * 95),
          current: done,
          total,
          message: `正在下载漫画图片 ${done} / ${total} 页…`,
          done: false,
        }),
    });
    const shelf = await shelfImportedPages(pages);
    setImportProgress(progressId, { progress: 100, current: pages.length, total: info.filenames.length, message: "章节已存入漫画柜。", done: true });
    res.json({ pages, shelf, chapters: 1 });
  } catch (error) {
    setImportProgress(progressId, { progress: importProgress.get(progressId)?.progress || 0, message: error.message || "漫画导入失败。", done: true });
    await Promise.all(
      createdFiles.map((filename) =>
        rm(path.join(MEDIA_DIR, filename), { force: true }),
      ),
    );
    next(error);
  }
});

app.post("/api/import/chapters", async (req, res, next) => {
  const createdFiles = [];
  const progressId = String(req.body?.progressId || "");
  try {
    const requested = Array.isArray(req.body?.chapters) ? req.body.chapters : [];
    const seen = new Set();
    const items = [];
    for (const item of requested) {
      const id = String(item?.id || "");
      if (!/^[0-9a-f-]{36}$/i.test(id))
        throw importError(400, "章节编号无效。");
      if (seen.has(id)) continue;
      seen.add(id);
      const label =
        String(item?.title || "").trim().slice(0, 40) || `第 ${items.length + 1} 章`;
      items.push({
        id,
        label,
        seriesTitle: String(item?.seriesTitle || req.body?.seriesTitle || "").trim().slice(0, 120),
      });
    }
    if (!items.length) throw importError(400, "请选择要导入的章节。");
    setImportProgress(progressId, {
      progress: 0,
      current: 0,
      total: 0,
      message: `正在读取 ${items.length} 个章节…`,
      done: false,
    });
    const infos = [];
    for (const [index, item] of items.entries()) {
      const info = await fetchChapterInfo(item.id);
      infos.push({ ...info, label: item.label, seriesTitle: item.seriesTitle });
      setImportProgress(progressId, {
        progress: Math.round(((index + 1) / items.length) * 5),
        message: `已读取 ${index + 1} / ${items.length} 个章节…`,
        done: false,
      });
    }
    const totalPages = infos.reduce((sum, info) => sum + info.filenames.length, 0);
    const pages = [];
    for (const [chapterIndex, info] of infos.entries()) {
      const chapterPages = await downloadChapterPages(info, createdFiles, {
        label: info.label,
        series: info.seriesTitle,
        onPage: (done, total) => {
          const overall = pages.length + done;
          setImportProgress(progressId, {
            progress: Math.round(5 + (overall / totalPages) * 89),
            current: overall,
            total: totalPages,
            message: `正在下载第 ${chapterIndex + 1} / ${infos.length} 个章节 ${done} / ${total} 页（总计 ${overall} / ${totalPages} 页）…`,
            done: false,
          });
        },
      });
      pages.push(...chapterPages);
    }
    setImportProgress(progressId, {
      progress: 95,
      current: pages.length,
      total: totalPages,
      message: "正在存入漫画柜…",
      done: false,
    });
    const shelf = await shelfImportedPages(pages);
    setImportProgress(progressId, {
      progress: 100,
      current: pages.length,
      total: totalPages,
      message: `已存入漫画柜 ${infos.length} 个章节，共 ${pages.length} 页。`,
      done: true,
    });
    res.json({ pages, chapters: infos.length, shelf });
  } catch (error) {
    setImportProgress(progressId, { progress: importProgress.get(progressId)?.progress || 0, message: error.message || "漫画导入失败。", done: true });
    await Promise.all(
      createdFiles.map((filename) =>
        rm(path.join(MEDIA_DIR, filename), { force: true }),
      ),
    );
    next(error);
  }
});

function findLocalImage(url) {
  const clean = String(url || "").split(/[?#]/, 1)[0];
  const mediaMatch = clean.match(
    /^\/api\/media\/([\w-]+\.(?:jpe?g|png|webp|gif|avif))$/i,
  );
  if (mediaMatch) return path.join(MEDIA_DIR, mediaMatch[1]);
  const assetMatch = clean.match(
    /^\/assets\/([\w.-]+\.(?:jpe?g|png|webp|gif|avif))$/i,
  );
  if (assetMatch) return path.join(PUBLIC_DIR, "assets", assetMatch[1]);
  return null;
}

async function getImageData(url) {
  const localPath = findLocalImage(url);
  if (localPath) {
    const bytes = await readFile(localPath);
    const ext = path.extname(localPath).toLowerCase();
    const mime = {
      ".jpg": "image/jpeg",
      ".jpeg": "image/jpeg",
      ".png": "image/png",
      ".webp": "image/webp",
      ".avif": "image/avif",
      ".gif": "image/gif",
    }[ext];
    return `data:${mime};base64,${bytes.toString("base64")}`;
  }
  if (/^https:\/\//i.test(url)) return String(url);
  throw new Error("图片地址无效，请重新导入漫画页面。");
}

async function callChatCompletion(
  settings,
  messages,
  { json = false, signal } = {},
) {
  if (settings.visionProvider === "local") await ensureLocalVision();
  else if (!settings.apiKey)
    throw new Error(
      "请先在设置中填写兼容 OpenAI 的 API Key，才能自动识别和翻译。",
    );
  const response = await fetch(
    `${settings.visionProvider === "local" ? localVisionUrl : normalizeBaseUrl(settings.baseUrl)}/chat/completions`,
    {
      method: "POST",
      headers: {
        ...(settings.visionProvider === "local" ? {} : { Authorization: `Bearer ${settings.apiKey}` }),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: settings.visionProvider === "local" ? localVisionModel : settings.visionModel,
        messages,
        temperature: json ? 0.2 : 0.6,
        ...(json ? { response_format: { type: "json_object" } } : {}),
      }),
      signal: signal
        ? AbortSignal.any([signal, AbortSignal.timeout(300000)])
        : AbortSignal.timeout(300000),
    },
  );
  const payload = await response.json().catch(() => ({}));
  if (!response.ok)
    throw new Error(
      payload.error?.message || `AI 接口请求失败（${response.status}）。`,
    );
  const content = payload.choices?.[0]?.message?.content;
  const text = Array.isArray(content)
    ? content.map((part) => typeof part === "string" ? part : part?.text || "").join("\n")
    : typeof content === "string"
      ? content
      : content?.text || "";
  if (!text) throw new Error("AI 返回了空内容，请检查模型设置。");
  return text;
}

function updateJob(job, fields) {
  Object.assign(job, fields, { updatedAt: new Date().toISOString() });
}

function titleText(page, field) {
  return String(page[field] || "").trim();
}

function readModelText(...values) {
  for (const value of values) {
    if (typeof value === "string" && value.trim()) return value.trim();
    if (Array.isArray(value)) {
      const text = value.map((item) => typeof item === "string" ? item : "").filter(Boolean).join("\n");
      if (text) return text;
    }
  }
  return "";
}

function unwrapModelResult(value) {
  let result = value;
  for (let depth = 0; depth < 3; depth += 1) {
    if (typeof result === "string") {
      try {
        result = JSON.parse(result);
      } catch {
        return null;
      }
    }
    if (!result || typeof result !== "object" || Array.isArray(result)) return null;
    let nested = result.result || result.data || result.output;
    if (typeof nested === "string" && !/^\s*[\[{]/.test(nested)) nested = null;
    if (!nested || typeof nested !== "object" && typeof nested !== "string") return result;
    result = nested;
  }
  return result && typeof result === "object" && !Array.isArray(result) ? result : null;
}

const MAX_TRANSLATION_BOX_AREA = 700_000;

function hasLocalizedTextBounds(block) {
  const { x, y, width, height } = block;
  if (![x, y, width, height].every(Number.isFinite)) return false;
  if (x < 0 || y < 0 || x >= 1000 || y >= 1000 || width < 1 || height < 1)
    return false;
  const clippedWidth = Math.min(width, 1000 - x);
  const clippedHeight = Math.min(height, 1000 - y);
  return clippedWidth * clippedHeight <= MAX_TRANSLATION_BOX_AREA;
}

function modelTextBlocks(decoded) {
  const source = decoded.blocks || decoded.textBlocks || decoded.text_blocks || decoded.segments || decoded.texts || decoded.items;
  if (!Array.isArray(source)) return [];
  return source.slice(0, 200).flatMap((block) => {
    if (!block || typeof block !== "object") return [];
    const original = readModelText(block.original, block.originalText, block.original_text, block.sourceText, block.source_text, block.source, block.text, block["原文"]);
    const translation = readModelText(block.translation, block.translationText, block.translation_text, block.translatedText, block.translated_text, block.targetText, block.target_text, block.target, block.chinese, block.zh, block["译文"]);
    const box = block.bbox || block.boundingBox || block.bounding_box || block.box || block.coordinates || block.position || {};
    const x = Math.round(Number(block.x ?? box.x ?? box.left ?? (Array.isArray(box) ? box[0] : undefined)));
    const y = Math.round(Number(block.y ?? box.y ?? box.top ?? (Array.isArray(box) ? box[1] : undefined)));
    let width = Math.round(Number(block.width ?? box.width ?? (box.right != null ? box.right - x : undefined)));
    let height = Math.round(Number(block.height ?? box.height ?? (box.bottom != null ? box.bottom - y : undefined)));
    if (Array.isArray(box) && box.length >= 4) {
      const left = Math.round(Number(box[0]));
      const top = Math.round(Number(box[1]));
      const right = Math.round(Number(box[2]));
      const bottom = Math.round(Number(box[3]));
      width = right - left;
      height = bottom - top;
    }
    if (!original && !translation) return [];
    return [{ original, translation, x, y, width, height }];
  });
}

function translationPrompt(tone, previousNarration, compact = false, pageLabel = "") {
  const toneText = tone === "faithful" ? "忠实直译并保留对白" : "适合短视频口播，生动流畅且不改变剧情";
  const prefix = pageLabel ? `${pageLabel}\n` : "";
  if (compact)
    return `${prefix}你是专业漫画译者。识别本页所有对白、旁白和有意义的拟声词，按阅读顺序逐条翻译成简体中文。只返回 JSON：{"blocks":[{"original":"该区域原文","translation":"该区域中文译文","x":0,"y":0,"width":0,"height":0}]}。坐标用 0 到 1000 的整数，基于整页宽高归一化，(x, y) 是文字区域左上角，width、height 是区域尺寸。框必须紧贴该条文字本身，不要使用整页范围，宽或高不得超过整页的 90%，面积不得超过整页的 70%。每个文字区域单独一条，不要漏掉任何气泡或旁白。不同文字区域的坐标不能相同。页面没有文字时 blocks 返回空数组。解说语气为${toneText}。`;
  return `${prefix}你是专业漫画译者。请按漫画阅读顺序识别本页所有对白、旁白和有意义的拟声词，并翻译成简体中文。每个文字区域都要单独返回一个 blocks 项，保留语气、人物名和原文顺序。每项必须包含 original（该区域原文）、translation（该区域中文译文）、x、y、width、height。位置坐标使用 0 到 1000 的整数，基于完整原图宽高归一化，x、y 是文字区域左上角，width、height 是区域尺寸。坐标框必须紧贴对应文字或气泡，只覆盖该文字区域，不能使用整页范围；每个框宽度或高度不得大于整页的 90%，框面积不得超过整页面积的 70%。竖排文字也按其实际区域标注。不同文字区域的坐标不能相同。页面没有文字时 blocks 返回空数组。字段 original 是按阅读顺序拼接的页面原文，translation 是按同一顺序拼接的完整译文，narration 是简洁自然的中文配音台词。解说语气为${toneText}。可结合前文解说衔接，但不要重复或臆造情节：\n${previousNarration || "无"}\n只返回包含 original、translation、narration 和 blocks 数组的 JSON 对象。`;
}

/** 大量文字块落在同一个格子里时，说明模型没有给出有效坐标。 */
function layoutLooksDegenerate(blocks) {
  if (blocks.length < 3) return false;
  const cells = new Set(
    blocks.map((block) => `${Math.round(block.x / 60)}:${Math.round(block.y / 60)}:${Math.round(block.width / 60)}:${Math.round(block.height / 60)}`),
  );
  return cells.size <= Math.max(1, Math.floor(blocks.length * 0.35));
}

function parseTranslationPayload(result) {
  let decoded;
  try {
    decoded = JSON.parse(String(result || "").trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, ""));
  } catch {
    throw new Error("AI 返回的翻译格式无效（可能是页面文字过多导致输出被截断），正在重试。");
  }
  const unwrapped = unwrapModelResult(decoded);
  if (!unwrapped)
    throw new Error("AI 返回的翻译结果不是有效对象，请检查视觉模型输出格式。");
  return unwrapped;
}

async function translateOnePage(job, apiSettings, page, previousNarration, pageLabel) {
  const image = await getImageData(page.url || page.imageUrl);
  const attempts = 2;
  let lastError;
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    if (job.cancelled) throw new Error("任务已取消。");
    try {
      const result = await callChatCompletion(
        apiSettings,
        [
          {
            role: "user",
            content: [
              { type: "text", text: translationPrompt(job.settings.tone, previousNarration, attempt > 0, pageLabel) },
              { type: "image_url", image_url: { url: image, detail: "high" } },
            ],
          },
        ],
        { json: true, signal: job.abortController.signal },
      );
      const decoded = parseTranslationPayload(result);
      const blocks = modelTextBlocks(decoded);
      const hasTextResult = ["original", "originalText", "original_text", "sourceText", "source_text", "原文", "translation", "translationText", "translation_text", "translatedText", "translated_text", "targetText", "target_text", "译文", "blocks", "textBlocks", "text_blocks", "segments", "texts", "items", "narration", "explanation", "summary", "voiceover", "voice_over", "voiceover_text", "解说"].some((key) => Object.hasOwn(decoded, key));
      if (!hasTextResult) {
        const fields = Object.keys(decoded).slice(0, 12).join(", ") || "无";
        throw new Error(`AI 翻译结果中没有可识别的文本字段（收到：${fields}）。`);
      }
      const original = readModelText(decoded.original, decoded.originalText, decoded.original_text, decoded.sourceText, decoded.source_text, decoded["原文"]) || blocks.map((block) => block.original).filter(Boolean).join("\n");
      const translation = readModelText(decoded.translation, decoded.translationText, decoded.translation_text, decoded.translatedText, decoded.translated_text, decoded.targetText, decoded.target_text, decoded.chinese, decoded.zh, decoded["译文"]) || blocks.map((block) => block.translation).filter(Boolean).join("\n");
      // 有原文却没有可定位的译文时，再试一次，避免整页看起来像没翻译。
      if (attempt === 0 && (original || translation) && !blocks.length) {
        lastError = new Error("未识别出文字位置，正在重试。");
        continue;
      }
      // 坐标全部重叠时视为无效定位：保留整页译文，交由界面提示重试。
      if (layoutLooksDegenerate(blocks)) {
        page.original = original.slice(0, 12000);
        page.translation = translation.slice(0, 12000);
        if (attempt === 0) {
          lastError = new Error("模型未给出有效的文字坐标，正在重试。");
          continue;
        }
        throw new Error("模型未给出有效的文字坐标（文字框全部重叠），本页译文已保留但无法定位，请重试本页。");
      }
      page.original = original.slice(0, 12000);
      page.translation = translation.slice(0, 12000);
      page.narration = readModelText(decoded.narration, decoded.explanation, decoded.summary, decoded.voiceover, decoded.voice_over, decoded.voiceover_text, decoded["解说"]) || page.translation;
      const translatedBlocks = blocks.filter((block) => block.translation.trim());
      const positionedBlocks = blocks.filter(hasLocalizedTextBounds);
      const positionedTranslationCount = positionedBlocks.filter((block) => block.translation.trim()).length;
      page.textBlockWarningCount = Math.max(0, translatedBlocks.length - positionedTranslationCount);
      page.textBlocks = positionedBlocks.map((block) => {
        const { x, y, width, height } = block;
        return {
          original: block.original.slice(0, 2000),
          translation: block.translation.slice(0, 2000),
          x,
          y,
          width: Math.min(width, 1000 - x),
          height: Math.min(height, 1000 - y),
        };
      });
      delete page.translationError;
      page.audioUrl = "";
      page.duration = Math.max(3, Math.min(60, Number(page.duration) || 5));
      return;
    } catch (error) {
      if (job.cancelled) throw new Error("任务已取消。");
      lastError = error;
      if (attempt + 1 < attempts) await new Promise((resolve) => setTimeout(resolve, 800));
    }
  }
  throw lastError || new Error("本页翻译失败。");
}

/**
 * 页面是否已有译文，口径与漫画柜的「已译」一致。
 * 上一次翻译失败的页面不算已翻译，补译时仍会重试。
 */
function pageAlreadyTranslated(page) {
  if (page?.translationError) return false;
  if (titleText(page, "translation")) return true;
  return Array.isArray(page?.textBlocks)
    && page.textBlocks.some((block) => String(block?.translation || "").trim());
}

async function translatePages(job, apiSettings) {
  const failedPages = [];
  // 一键生成视频只补译还没有译文的页面：漫画柜里已经翻译过的页面原样保留，不重新识别。
  const skipTranslated = job.type === "pipeline";
  const skippedPages = skipTranslated ? job.pages.filter(pageAlreadyTranslated).length : 0;
  updateJob(job, {
    stage: "translate",
    processedPages: 0,
    failedPages,
    message: skippedPages === job.pages.length
      ? "所有页面都已有译文，跳过翻译。"
      : "正在识别画面文字并翻译…",
  });
  for (let index = 0; index < job.pages.length; index += 1) {
    if (job.cancelled) throw new Error("任务已取消。");
    const page = job.pages[index];
    const pageLabel = `第 ${index + 1} / ${job.pages.length} 页`;
    if (skipTranslated && pageAlreadyTranslated(page)) {
      updateJob(job, { message: `${pageLabel}已有译文，跳过翻译。` });
    } else {
      const previousNarration = job.pages
        .slice(Math.max(0, index - 3), index)
        .map((previousPage) => titleText(previousPage, "narration"))
        .filter(Boolean)
        .join("\n");
      updateJob(job, {
        message: `正在翻译${pageLabel}…`,
        progress: Math.round((index / job.pages.length) * 100),
      });
      try {
        await translateOnePage(
          job,
          apiSettings,
          page,
          previousNarration,
          `本页是本篇第 ${index + 1} / ${job.pages.length} 页，页面名「${page.name || index + 1}」。`,
        );
        if (job.cancelled) throw new Error("任务已取消。");
      } catch (error) {
        if (job.cancelled) throw new Error("任务已取消。");
        // 单页失败不终止整篇翻译，记录后继续处理剩余页面。
        page.translationError = error.message || "本页翻译失败。";
        page.textBlocks = Array.isArray(page.textBlocks) ? page.textBlocks : [];
        failedPages.push({
          id: page.id,
          name: page.name || `第 ${index + 1} 页`,
          error: page.translationError,
        });
      }
    }
    updateJob(job, {
      processedPages: index + 1,
      progress: Math.round(((index + 1) / job.pages.length) * 100),
      message: `正在处理${pageLabel}…`,
    });
  }
  const donePages = job.pages.length - failedPages.length;
  if (failedPages.length && !donePages)
    throw new Error(`全部 ${job.pages.length} 页翻译失败：${failedPages[0].error}`);
  const skippedNote = skippedPages ? `另有 ${skippedPages} 页已有译文，未重新翻译。` : "";
  updateJob(job, {
    pages: job.pages,
    failedPages,
    skippedPages,
    progress: 100,
    message: failedPages.length
      ? `识别与翻译完成 ${donePages} / ${job.pages.length} 页，${failedPages.length} 页失败，可重试这些页面。${skippedNote}`
      : `识别与翻译完成。${skippedNote}`,
  });
}

const defaultOnlineVoice = "edge-xiaoyi";

function onlineVoice(value) {
  const voice = String(value || "").trim();
  if (!voice || voice === "local" || /^Microsoft\s/i.test(voice))
    return defaultOnlineVoice;
  return voice;
}

async function makeSpeech(text, voice, speed, apiSettings, outputName, job) {
  const outputPath = path.join(MEDIA_DIR, outputName);
  const edgeVoices = {
    "edge-xiaoyi": ["zh-CN-XiaoyiNeural", "+10Hz"],
    "edge-xiaoxiao": ["zh-CN-XiaoxiaoNeural", "+0Hz"],
    "edge-yunxia": ["zh-CN-YunxiaNeural", "+5Hz"],
    "edge-yunxi": ["zh-CN-YunxiNeural", "+0Hz"],
    "edge-yunjian": ["zh-CN-YunjianNeural", "+0Hz"],
  };
  if (Object.hasOwn(edgeVoices, voice)) {
    const [voiceName, pitch] = edgeVoices[voice];
    const rate = Math.round((Math.max(0.5, Math.min(2, speed)) - 1) * 100);
    const cli = path.join(ROOT, "node_modules", "node-edge-tts", "bin.js");
    try {
      for (let attempt = 0; ; attempt += 1) {
        if (job?.cancelled) throw new Error("任务已取消。");
        try {
          await runProcess(process.execPath, [cli, "-t", text, "-v", voiceName,
            "-f", outputPath, `--pitch=${pitch}`, `--rate=${rate >= 0 ? "+" : ""}${rate}%`,
            "--timeout", "60000"], {
            timeout: 75000,
            onChild(child) { if (job) job.child = child; },
          });
          break;
        } catch (error) {
          await rm(outputPath, { force: true });
          if (!/429/.test(error.message)) throw error;
          if (attempt >= 3) throw new Error("在线语音服务请求过于频繁，请稍后重试。");
          await new Promise((resolve) => setTimeout(resolve, 3000 * (attempt + 1)));
        }
      }
    } finally {
      if (job) job.child = null;
    }
    return outputPath;
  }
  if (apiSettings.apiKey) {
    const response = await fetch(
      `${normalizeBaseUrl(apiSettings.baseUrl)}/audio/speech`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiSettings.apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: apiSettings.ttsModel,
          voice: voice === "custom" ? apiSettings.voice : voice,
          input: text,
          speed: Math.max(0.25, Math.min(4, speed)),
          response_format: "mp3",
        }),
        signal: job
          ? AbortSignal.any([
              job.abortController.signal,
              AbortSignal.timeout(120000),
            ])
          : AbortSignal.timeout(120000),
      },
    );
    if (!response.ok) {
      const payload = await response.json().catch(() => ({}));
      throw new Error(
        payload.error?.message || `配音接口请求失败（${response.status}）。`,
      );
    }
    await writeFile(outputPath, Buffer.from(await response.arrayBuffer()), {
      flag: "wx",
    });
    return outputPath;
  }
  throw new Error("请在设置中填写语音 API Key，以使用在线配音。");
}

app.post("/api/voice-preview", async (req, res) => {
  const voice = onlineVoice(req.body?.voice);
  const text = String(req.body?.text || "你好，一起来看看今天的漫画吧。").slice(0, 12000);
  const settings = await readSettings();
  const filename = mediaFilename("mp3");
  const outputPath = path.join(MEDIA_DIR, filename);
  try {
    await makeSpeech(text, voice, Number(req.body?.speed) || 1, settings, filename);
    res.sendFile(outputPath, (error) => {
      void rm(outputPath, { force: true }).catch(console.error);
      if (error && !res.headersSent) res.sendStatus(500);
    });
  } catch (error) {
    await rm(outputPath, { force: true });
    res.status(500).json({ error: error.message || "语音试听失败。" });
  }
});

async function voicePages(job, apiSettings) {
  updateJob(job, { stage: "voice", message: "正在生成中文配音…" });
  const speed = Number(job.settings.speed) || 1;
  const voice = job.settings.voice;
  for (let index = 0; index < job.pages.length; index += 1) {
    if (job.cancelled) throw new Error("任务已取消。");
    const page = job.pages[index];
    const text = titleText(page, "narration") || titleText(page, "translation");
    if (!text) {
      page.audioUrl = "";
    } else {
      const filename = mediaFilename("mp3");
      const audioPath = await makeSpeech(
        text,
        voice,
        speed,
        apiSettings,
        filename,
        job,
      );
      page.audioUrl = `/api/media/${filename}`;
      page.duration = await audioDuration(
        audioPath,
        Math.max(3, Math.ceil(text.length / 4 / speed)),
      );
    }
    updateJob(job, {
      progress: Math.round(((index + 1) / job.pages.length) * 100),
      message: `正在配音第 ${index + 1} / ${job.pages.length} 页…`,
    });
  }
  updateJob(job, { pages: job.pages, progress: 100, message: "配音完成。" });
}

async function audioDuration(filename, fallback = 5) {
  // 解码一遍拿真实时长：mp3 只有比特率估算，按估算值截断会切掉配音结尾。
  try {
    const { stderr } = await runProcess(getFfmpegPath(), [
      "-hide_banner",
      "-i",
      filename,
      "-vn",
      "-f",
      "null",
      "-",
    ]);
    const times = [...stderr.matchAll(/time=(\d+):(\d+):(\d+(?:\.\d+)?)/g)];
    const last = times.at(-1);
    if (last)
      return Math.max(
        2,
        Number(last[1]) * 3600 + Number(last[2]) * 60 + Number(last[3]) + 0.2,
      );
  } catch (error) {
    const match = error.message.match(
      /Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/,
    );
    if (match)
      return Math.max(
        2,
        Number(match[1]) * 3600 +
          Number(match[2]) * 60 +
          Number(match[3]) +
          0.25,
      );
  }
  return fallback;
}

function escapeSubtitleText(text) {
  return String(text || "")
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\N")
    .replace(/[{}]/g, "");
}

function assTimestamp(seconds) {
  const centiseconds = Math.round(seconds * 100);
  const hours = Math.floor(centiseconds / 360000);
  const minutes = Math.floor((centiseconds % 360000) / 6000);
  const wholeSeconds = Math.floor((centiseconds % 6000) / 100);
  return `${hours}:${String(minutes).padStart(2, "0")}:${String(wholeSeconds).padStart(2, "0")}.${String(centiseconds % 100).padStart(2, "0")}`;
}

async function makeSubtitle(page, outputFile, width, height) {
  const text = String(page.narration || page.translation || "").trim();
  const lines = text
    .split(/(?<=[，。！？；,.!?;])|\r?\n/u)
    .flatMap((sentence) => sentence.match(/.{1,14}/gu) || [])
    .map((line) => line.trim())
    .filter(Boolean);
  const fontSize = Math.round(Math.min(width, height) * 0.052);
  const header = `[Script Info]\nScriptType: v4.00+\nPlayResX: ${width}\nPlayResY: ${height}\nWrapStyle: 2\nScaledBorderAndShadow: yes\n\n[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\nStyle: Default,Microsoft YaHei,${fontSize},&H00FFFFFF,&H000000FF,&H00111111,&H80000000,1,0,0,0,100,100,0,0,1,3,1,2,40,40,${Math.round(height * 0.08)},1\n\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n`;
  const end = Math.max(2, Number(page.duration) || 5);
  const totalLength = lines.reduce((sum, line) => sum + line.length, 0);
  let current = 0;
  const dialogue = lines
    .map((line) => {
      const start = current;
      current += (end * line.length) / totalLength;
      return `Dialogue: 0,${assTimestamp(start)},${assTimestamp(current)},Default,,0,0,0,,${escapeSubtitleText(line)}`;
    })
    .join("\n");
  await writeFile(outputFile, `${header}${dialogue}\n`, "utf8");
}

function escapeFilterPath(filename) {
  return path
    .resolve(filename)
    .replace(/\\/g, "/")
    .replace(/:/g, "\\:")
    .replace(/'/g, "\\'");
}

function videoDimensions(settings) {
  const resolution = Number(settings.resolution) === 1080 ? 1080 : 720;
  const ratios = { "9:16": [9, 16], "16:9": [16, 9], "1:1": [1, 1] };
  const [ratioWidth, ratioHeight] = ratios[settings.ratio] || ratios["9:16"];
  const width =
    ratioWidth <= ratioHeight
      ? resolution
      : Math.round((resolution * ratioWidth) / ratioHeight / 2) * 2;
  const height =
    ratioWidth <= ratioHeight
      ? Math.round((resolution * ratioHeight) / ratioWidth / 2) * 2
      : resolution;
  return { width, height };
}

async function renderVideo(job, apiSettings) {
  if (!(await isFfmpegAvailable()))
    throw new Error(
      "未找到 FFmpeg。请检查项目启动时下载的 ffmpeg-static，或在 .env.example 中配置 FFMPEG_PATH。",
    );
  const dimensions = videoDimensions(job.settings);
  const directory = path.join(JOB_DIR, job.id);
  await mkdir(directory, { recursive: true });
  const segments = [];
  updateJob(job, { stage: "render", message: "正在合成视频…" });
  try {
    for (let index = 0; index < job.pages.length; index += 1) {
      if (job.cancelled) throw new Error("任务已取消。");
      const page = job.pages[index];
      const imagePath = findLocalImage(page.url || page.imageUrl);
      if (!imagePath)
        throw new Error(`第 ${index + 1} 页图片没有本地文件，请重新导入。`);
      let duration = Math.max(2, Math.min(600, Number(page.duration) || 5));
      let audioPath;
      if (page.audioUrl) {
        const audioMatch = String(page.audioUrl).match(
          /^\/api\/media\/([\w-]+\.(?:mp3|wav|m4a))$/i,
        );
        if (!audioMatch) throw new Error(`第 ${index + 1} 页配音文件无效。`);
        audioPath = path.join(MEDIA_DIR, audioMatch[1]);
      } else {
        const narration =
          titleText(page, "narration") || titleText(page, "translation");
        if (narration) {
          const filename = mediaFilename("mp3");
          audioPath = await makeSpeech(
            narration,
            job.settings.voice,
            Number(job.settings.speed) || 1,
            apiSettings,
            filename,
            job,
          );
          page.audioUrl = `/api/media/${filename}`;
        }
      }
      let subtitleDuration = duration;
      if (audioPath) {
        subtitleDuration = await audioDuration(audioPath, duration);
        duration = Math.max(duration, subtitleDuration);
      }
      page.duration = duration;
      const segmentName = `segment-${String(index + 1).padStart(3, "0")}.mp4`;
      const segmentPath = path.join(directory, segmentName);
      const subtitlePath = path.join(directory, `subtitle-${index + 1}.ass`);
      const { width, height } = dimensions;
      if (job.settings.subtitles !== false)
        await makeSubtitle({ ...page, duration: subtitleDuration }, subtitlePath, width, height);
      const canvas = `scale=${width}:${height}:force_original_aspect_ratio=decrease,pad=${width}:${height}:(ow-iw)/2:(oh-ih)/2:color=white,setsar=1`;
      const zoompan =
        job.settings.motion === false
          ? `${canvas},fps=25`
          : `${canvas},zoompan=z='min(1+on*0.00012,1.025)':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2':d=1:s=${width}x${height}:fps=25`;
      const subtitleFilter =
        job.settings.subtitles !== false
          ? `,subtitles='${escapeFilterPath(subtitlePath)}'`
          : "";
      const videoFilter = `${zoompan}${subtitleFilter}`;
      const args = ["-y", "-loop", "1", "-framerate", "25", "-i", imagePath];
      if (audioPath) args.push("-i", audioPath);
      else
        args.push(
          "-f",
          "lavfi",
          "-i",
          "anullsrc=channel_layout=stereo:sample_rate=44100",
        );
      args.push("-vf", videoFilter, "-map", "0:v:0");
      // 每段音频统一成 44.1 kHz 立体声：配音 mp3 可能是 24 kHz 单声道，
      // 与无声页的 anullsrc 混在一起直接 concat -c copy 会让音轨参数错乱（导出后无声/爆音）。
      if (audioPath) args.push("-map", "1:a:0", "-af", "apad");
      else args.push("-map", "1:a:0");
      args.push(
        "-t",
        String(duration),
        "-r",
        "25",
        "-c:v",
        "libx264",
        "-preset",
        "veryfast",
        "-pix_fmt",
        "yuv420p",
        "-c:a",
        "aac",
        "-b:a",
        "128k",
        "-ar",
        "44100",
        "-ac",
        "2",
        "-movflags",
        "+faststart",
        segmentPath,
      );
      await runProcess(getFfmpegPath(), args, {
        onChild(child) {
          job.child = child;
        },
      });
      job.child = null;
      segments.push(segmentPath);
      updateJob(job, {
        progress: Math.round(((index + 1) / job.pages.length) * 100),
        pages: job.pages,
        message: `已合成第 ${index + 1} / ${job.pages.length} 页…`,
      });
    }
    const concatFile = path.join(directory, "concat.txt");
    const concatList = segments
      .map(
        (segment) =>
          `file '${segment.replace(/\\/g, "/").replace(/'/g, "'\\''")}'`,
      )
      .join("\n");
    await writeFile(concatFile, concatList, "utf8");
    const filename = `mansu-${job.id}.mp4`;
    const outputPath = path.join(MEDIA_DIR, filename);
    await runProcess(
      getFfmpegPath(),
      [
        "-y",
        "-f",
        "concat",
        "-safe",
        "0",
        "-i",
        concatFile,
        "-map",
        "0:v:0",
        "-map",
        "0:a:0",
        "-c:v",
        "copy",
        // 音频重新编码一遍：即使某段参数异常，也能得到一条时间戳连续、可以正常播放的音轨。
        "-c:a",
        "aac",
        "-b:a",
        "128k",
        "-ar",
        "44100",
        "-ac",
        "2",
        "-movflags",
        "+faststart",
        outputPath,
      ],
      {
        onChild(child) {
          job.child = child;
        },
      },
    );
    job.child = null;
    const duration = segments.reduce(
      (sum, _segment, index) =>
        sum + Math.max(2, Number(job.pages[index]?.duration) || 5),
      0,
    );
    updateJob(job, {
      pages: job.pages,
      progress: 100,
      message: "视频已导出。",
      result: { url: `/api/media/${filename}`, filename, duration },
    });
  } catch (error) {
    job.child = null;
    throw error;
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
}

function sanitizePage(page) {
  const url = String(page.url || page.imageUrl || "");
  if (!findLocalImage(url) && !/^https:\/\//i.test(url))
    throw new Error("有漫画页面尚未导入，请重新添加图片。");
  return {
    id: String(page.id || randomUUID()),
    url,
    imageUrl: url,
    name: String(page.name || "漫画分镜").slice(0, 180),
    original: String(page.original || "").slice(0, 12000),
    translation: String(page.translation || "").slice(0, 12000),
    textBlocks: Array.isArray(page.textBlocks)
      ? page.textBlocks.slice(0, 200).flatMap((block) => {
          const x = Math.round(Number(block?.x));
          const y = Math.round(Number(block?.y));
          const width = Math.round(Number(block?.width));
          const height = Math.round(Number(block?.height));
          if (![x, y, width, height].every(Number.isFinite) || x < 0 || y < 0 || width < 1 || height < 1 || x >= 1000 || y >= 1000) return [];
          return [{
            original: String(block.original || "").slice(0, 2000),
            translation: String(block.translation || "").slice(0, 2000),
            x,
            y,
            width: Math.min(width, 1000 - x),
            height: Math.min(height, 1000 - y),
          }];
        })
      : [],
    narration: String(page.narration || "").slice(0, 12000),
    duration: Math.max(2, Math.min(600, Number(page.duration) || 5)),
    audioUrl: String(page.audioUrl || ""),
    // 保留失败标记：一键生成视频据此判断这一页需要重译，而不是当成已翻译跳过。
    translationError: page.translationError ? String(page.translationError).slice(0, 500) : undefined,
    series: String(page.series || "").slice(0, 120),
    chapter: String(page.chapter || "").slice(0, 120),
  };
}

function safeJobSettings(input = {}) {
  const acceptedRatios = new Set(["9:16", "16:9", "1:1"]);
  return {
    title: String(input.title || "漫画翻译").slice(0, 120),
    language: String(input.language || "zh-CN"),
    tone: input.tone === "faithful" ? "faithful" : "story",
    voice: onlineVoice(input.voice),
    speed: Math.max(0.5, Math.min(2, Number(input.speed) || 1)),
    ratio: acceptedRatios.has(input.ratio) ? input.ratio : "9:16",
    resolution: Number(input.resolution) === 1080 ? 1080 : 720,
    subtitles: input.subtitles !== false,
    motion: input.motion !== false,
  };
}

async function runJob(job, translationSettings) {
  if (job.status !== "queued") return;
  updateJob(job, {
    status: "running",
    stage: job.type === "translate" ? "translate" : job.type,
    progress: 0,
    message: "正在准备…",
  });
  try {
    const settings = translationSettings ?? (await readSettings());
    if (job.type === "translate" || job.type === "pipeline")
      await translatePages(job, settings);
    if (job.cancelled) throw new Error("任务已取消。");
    if (job.type === "voice" || job.type === "pipeline")
      await voicePages(job, settings);
    if (job.cancelled) throw new Error("任务已取消。");
    if (job.type === "render" || job.type === "pipeline")
      await renderVideo(job, settings);
    if (job.cancelled) {
      updateJob(job, {
        status: "cancelled",
        stage: "cancelled",
        message: "任务已取消。",
      });
      return;
    }
    // 翻译完成的章节自动归入漫画柜，按作品分组以便续译与回看。
    // 归档先于完成状态写入，保证前端收到 completed 时已带有 shelf 信息。
    let shelf = null;
    if (job.type === "translate" || job.type === "pipeline") {
      try {
        shelf = await libraryStore.archivePages({
          title: job.settings.title,
          pages: job.pages,
          source: job.type,
        });
      } catch (error) {
        console.error("归入漫画柜失败：", error.message);
      }
    }
    updateJob(job, {
      status: "completed",
      stage: "completed",
      progress: 100,
      pages: job.pages,
      shelf: shelf || job.shelf || null,
      message: job.result
        ? "视频已导出，可以下载。"
        : job.failedPages?.length
          ? `翻译完成 ${job.pages.length - job.failedPages.length} / ${job.pages.length} 页，${job.failedPages.length} 页失败。`
          : shelf
            ? shelf.count > 1
              ? `已把 ${shelf.count} 个章节归入漫画柜。`
              : `已归入《${shelf.seriesTitle}》${shelf.chapterLabel}。`
            : "处理完成。",
    });
  } catch (error) {
    if (job.cancelled)
      updateJob(job, {
        status: "cancelled",
        stage: "cancelled",
        message: "任务已取消。",
      });
    else
      updateJob(job, {
        status: "failed",
        stage: "failed",
        message: error.message || "任务失败，请重试。",
      });
  }
  delete job.child;
}

app.post("/api/jobs", async (req, res, next) => {
  try {
    const types = new Set(["translate", "voice", "render", "pipeline"]);
    const type = String(req.body?.type || "pipeline");
    const pages = Array.isArray(req.body?.pages) ? req.body.pages : [];
    if (!types.has(type))
      return res.status(400).json({ error: "处理步骤无效。" });
    const maximumPages = type === "translate" ? 300 : 80;
    if (pages.length < 1 || pages.length > maximumPages)
      return res.status(400).json({ error: `一次处理需要 1 到 ${maximumPages} 页漫画。` });
    const requestedVisionProvider = type === "translate" ? req.body?.settings?.visionProvider : undefined;
    const visionProvider = typeof requestedVisionProvider === "string"
      ? requestedVisionProvider.trim()
      : requestedVisionProvider;
    let translationSettings;
    if (visionProvider != null && visionProvider !== "") {
      if (visionProvider !== "local" && visionProvider !== "cloud")
        return res.status(400).json({ error: "请选择有效的翻译模型。" });
      if (visionProvider === "local" && !localVisionInstalled())
        return res.status(400).json({ error: "本机视觉模型文件不完整，请检查 .runtime/vision。" });
      translationSettings = { ...(await readSettings()), visionProvider };
      if (visionProvider === "cloud" && !translationSettings.apiKey)
        return res.status(400).json({ error: "请先在设置中填写自定义视觉 API 的 API Key。" });
      if (visionProvider === "cloud" && !String(translationSettings.visionModel || "").trim())
        return res.status(400).json({ error: "请先在设置中填写自定义视觉模型名称。" });
    }
    const running = [...jobs.values()].filter(
      (job) => job.status === "running" || job.status === "queued",
    );
    if (running.length >= 2)
      return res
        .status(429)
        .json({ error: "当前已有两个处理任务，请稍后再试。" });
    const job = {
      id: randomUUID(),
      type,
      status: "queued",
      stage: "queued",
      progress: 0,
      message: "已加入处理队列。",
      pages: pages.map(sanitizePage),
      settings: safeJobSettings(req.body.settings ?? {}),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      abortController: new AbortController(),
    };
    jobs.set(job.id, job);
    res.status(202).json({ id: job.id });
    void runJob(job, translationSettings);
  } catch (error) {
    next(error);
  }
});

function publicJob(job) {
  return {
    id: job.id,
    type: job.type,
    status: job.status,
    stage: job.stage,
    progress: job.progress,
    message: job.message,
    pages: job.pages,
    processedPages: job.processedPages,
    failedPages: job.failedPages,
    skippedPages: job.skippedPages || 0,
    result: job.result || null,
    shelf: job.shelf || null,
    createdAt: job.createdAt,
    updatedAt: job.updatedAt,
  };
}

app.get("/api/jobs/:id", (req, res) => {
  const job = jobs.get(req.params.id);
  if (!job)
    return res
      .status(404)
      .json({ error: "任务不存在或服务器已重启，请重新处理。" });
  res.json(publicJob(job));
});

app.post("/api/jobs/:id/cancel", (req, res) => {
  const job = jobs.get(req.params.id);
  if (!job) return res.status(404).json({ error: "任务不存在。" });
  if (job.status === "running" || job.status === "queued") {
    job.cancelled = true;
    job.abortController.abort();
    job.child?.kill("SIGTERM");
    if (job.status === "queued")
      updateJob(job, {
        status: "cancelled",
        stage: "cancelled",
        message: "任务已取消。",
      });
  }
  res.json(publicJob(job));
});

app.delete("/api/jobs/:id", (req, res) => {
  const job = jobs.get(req.params.id);
  if (!job) return res.status(404).json({ error: "任务不存在。" });
  if (job.status === "running" || job.status === "queued") {
    job.cancelled = true;
    job.abortController.abort();
    job.child?.kill("SIGTERM");
  }
  jobs.delete(job.id);
  res.json({ ok: true, id: req.params.id });
});

app.use("/api", (_req, res) => res.status(404).json({ error: "接口不存在。" }));
app.get("*path", (_req, res) =>
  res.sendFile(path.join(PUBLIC_DIR, "index.html")),
);

app.use((error, _req, res, _next) => {
  console.error(error);
  if (error instanceof multer.MulterError) {
    const message =
      error.code === "LIMIT_FILE_SIZE"
        ? "单张图片不能超过 30 MB。"
        : error.code === "LIMIT_FILE_COUNT"
          ? "一次最多导入 80 张图片。"
          : "图片上传失败。";
    return res.status(400).json({ error: message });
  }
  const message = error.message || "服务器处理失败，请重试。";
  res.status(error.status || 500).json({ error: message });
});

const port = Number(process.env.PORT) || 4173;
app.listen(port, "127.0.0.1", () =>
  console.log(`漫画翻译工作台已启动：http://127.0.0.1:${port}`),
);
