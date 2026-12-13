import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";

/**
 * 漫画柜：把翻译完成的章节按作品归柜。
 *
 * 归档规则示例：
 *   「TS薬なんか存在しないので物理的にTSしてみた 【第10話】」
 *     → 作品《TS薬なんか存在しないので物理的にTSしてみた》 / 第10話
 * 同一章节重复归档时覆盖旧记录；同一作品的不同章节追加到章节列表。
 */

const KANJI_DIGITS = {
  〇: 0,
  零: 0,
  一: 1,
  二: 2,
  三: 3,
  四: 4,
  五: 5,
  六: 6,
  七: 7,
  八: 8,
  九: 9,
  十: 10,
  百: 100,
  千: 1000,
  両: 2,
  两: 2,
};
const NUM = "(?:[0-9]+(?:\\.[0-9]+)?|[〇零一二三四五六七八九十百千両两]+)";
const VOLUME = "[話话章巻卷回幕節节期集]";
const PART = "(?:前編|前篇|後編|后篇|上巻|下巻|上|中|下)";
const MARKER_CORE = `(?:第\\s*${NUM}\\s*${VOLUME}?|${NUM}\\s*${VOLUME}|#\\s*[0-9]+|(?:chapter|chap|ch|episode|ep)\\.?\\s*#?\\s*[0-9]+)(?:\\s*${PART})?`;
const MARKER_GLOBAL = new RegExp(MARKER_CORE, "gi");
const MARKER_FULL = new RegExp(`^\\s*${MARKER_CORE}\\s*$`, "i");
const BRACKET = /[【\[（(〔〈]([^【】\[\]（）()〔〕〈〉]{0,40})[】\]）)〕〉]/g;

function cleanSpaces(value) {
  return String(value || "")
    .replace(/[\u3000\t]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** 去掉标题首尾的分隔符，避免拆分后残留「·」「-」等符号。 */
function trimSeparators(value) {
  return cleanSpaces(value).replace(/^[\s·・:：|｜/\\\-–—_]+|[\s·・:：|｜/\\\-–—_]+$/g, "");
}

function numeralValue(text) {
  const value = String(text || "").trim();
  if (!value) return null;
  if (/^[0-9]+(?:\.[0-9]+)?$/.test(value)) return Number(value);
  let total = 0;
  let current = 0;
  for (const character of value) {
    const digit = KANJI_DIGITS[character];
    if (digit == null) return null;
    if (digit >= 10) {
      total += (current || 1) * digit;
      current = 0;
    } else current = digit;
  }
  return total + current;
}

const KEYWORD_CANONICAL = { 話: "話", 话: "話", 章: "章", 巻: "巻", 卷: "巻", 回: "回", 幕: "幕", 節: "節", 节: "節", 期: "期", 集: "集" };

/** 章节标签 → 稳定的归并键，例如「第10话」「Ch.10」「10」都归为 n:10。 */
function chapterKeyOf(label) {
  const text = cleanSpaces(label);
  const match = text.match(new RegExp(`^\\s*(?:第\\s*)?(${NUM})\\s*(${VOLUME})?`, "i"));
  if (match) {
    const value = numeralValue(match[1]);
    const keyword = match[2] ? KEYWORD_CANONICAL[match[2]] || match[2] : "";
    if (value != null) return `n:${value}:${keyword}`;
  }
  const hash = text.match(/^#\s*([0-9]+)/);
  if (hash) return `n:${Number(hash[1])}:`;
  const latin = text.match(/^(?:chapter|chap|ch|episode|ep)\.?\s*#?\s*([0-9]+)/i);
  if (latin) return `n:${Number(latin[1])}:`;
  return `label:${titleKey(text)}`;
}

function chapterOrderOf(label) {
  const text = cleanSpaces(label);
  const match = text.match(new RegExp(`(?:第\\s*)?(${NUM})`, "i"));
  const value = match ? numeralValue(match[1]) : null;
  if (value == null) return 9999;
  const part = /前編|前篇/.test(text) ? 0.1 : /後編|后篇/.test(text) ? 0.9 : /上/.test(text) ? 0.2 : /中/.test(text) ? 0.5 : /下/.test(text) ? 0.8 : 0.5;
  return value + part / 10;
}

/** 标题归一化，用于作品/章节去重。 */
export function titleKey(value) {
  return String(value || "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\s\u3000]+/g, "")
    .replace(/[!-/:-@[-`{-~]/g, "")
    .replace(/[、。，．・：；！？「」『』（）【】〔〕〈〉《》〜～]/g, "");
}

/** 从名称里去掉页码、扩展名等导入痕迹。 */
function stripPageNoise(value) {
  return cleanSpaces(
    String(value || "")
      .replace(/\.(?:jpe?g|png|webp|gif|avif|bmp)$/i, "")
      .replace(/(?:[\s·・|｜\-–—_]+)?第\s*[0-9]+\s*[页頁]\s*$/i, "")
      .replace(/(?:[\s·・|｜\-–—_]+)?(?:page|p)\s*[0-9]+\s*$/i, "")
      .replace(/[\s_\-–—]+\d{1,4}\s*$/i, "")
      .replace(/[\s_\-–—]+(?:p|pg)\d{1,4}\s*$/i, ""),
  );
}

/**
 * 解析章节标题，拆出作品名和章节标签。
 * 支持「【第10話】」「第10話」「#10」「Ch. 10」「第十話」等写法。
 */
export function parseChapterTitle(rawTitle) {
  const original = cleanSpaces(String(rawTitle || "").normalize("NFKC"));
  if (!original) return { seriesTitle: "", chapterLabel: "", chapterOrder: 9999, chapterKey: "" };
  let working = original;
  const bracketLabels = [];

  // 1. 括号中的章节标记，例如 【第10話】、[Ch.10]、（第十话）
  for (const match of original.matchAll(BRACKET)) {
    const content = trimSeparators(match[1]);
    if (!content || !MARKER_FULL.test(content)) continue;
    bracketLabels.push(content);
    working = working.replace(match[0], " ");
  }
  working = trimSeparators(working.replace(/\s{2,}/g, " "));

  // 2. 正文中直接出现的章节标记，例如「… 第10話」「#1050」
  const inline = [];
  for (const match of working.matchAll(MARKER_GLOBAL)) {
    const text = trimSeparators(match[0]);
    const bareNumber = new RegExp(`^第\\s*${NUM}$`, "i").test(text);
    if (bareNumber) {
      const after = working.slice(match.index + match[0].length);
      const before = working.slice(0, match.index);
      if (!(after === "" || /^[\s·・:：|｜/\\\-–—]/.test(after))) continue;
      if (!(before === "" || /[\s·・:：|｜/\\\-–—]$/.test(before))) continue;
    }
    inline.push({ text, index: match.index, end: match.index + match[0].length });
  }

  let seriesTitle = working;
  let labels = [...bracketLabels];
  if (inline.length) {
    labels = [...inline.map((item) => item.text), ...bracketLabels];
    const first = inline[0];
    const prefix = trimSeparators(working.slice(0, first.index));
    // 标题以章节标记开头时，后面的文字更像章节名而不是作品名。
    seriesTitle = first.index === 0 || !prefix ? "" : prefix;
  }
  seriesTitle = trimSeparators(seriesTitle);

  const label = cleanSpaces(labels.join(" "));
  return {
    seriesTitle,
    chapterLabel: label,
    chapterOrder: chapterOrderOf(label),
    chapterKey: label ? chapterKeyOf(label) : "",
  };
}

/** 从页面名推断章节标题：优先使用导入时记录的章节名。 */
export function chapterTitleFromPages(pages = []) {
  const list = Array.isArray(pages) ? pages : [];
  const metaChapter = list.map((page) => String(page?.chapter || "").trim()).find(Boolean);
  if (metaChapter) return metaChapter;
  for (const page of list) {
    const name = stripPageNoise(page?.name);
    if (!name) continue;
    const parsed = parseChapterTitle(name);
    if (parsed.chapterLabel) return name;
  }
  return stripPageNoise(list[0]?.name);
}

function countTranslated(pages) {
  return pages.filter(
    (page) =>
      String(page.translation || "").trim() ||
      (Array.isArray(page.textBlocks) && page.textBlocks.some((block) => String(block?.translation || "").trim())),
  ).length;
}

function shelfPage(page) {
  const x = (value) => Math.round(Number(value));
  const blocks = Array.isArray(page?.textBlocks)
    ? page.textBlocks.slice(0, 200).flatMap((block) => {
        const bx = x(block?.x);
        const by = x(block?.y);
        const width = x(block?.width);
        const height = x(block?.height);
        if (![bx, by, width, height].every(Number.isFinite) || bx < 0 || by < 0 || width < 1 || height < 1 || bx >= 1000 || by >= 1000)
          return [];
        return [
          {
            original: String(block.original || "").slice(0, 2000),
            translation: String(block.translation || "").slice(0, 2000),
            x: bx,
            y: by,
            width: Math.min(width, 1000 - bx),
            height: Math.min(height, 1000 - by),
          },
        ];
      })
    : [];
  return {
    id: String(page?.id || randomUUID()),
    url: String(page?.url || page?.imageUrl || ""),
    name: String(page?.name || "").slice(0, 180),
    original: String(page?.original || "").slice(0, 12000),
    translation: String(page?.translation || "").slice(0, 12000),
    narration: String(page?.narration || "").slice(0, 12000),
    duration: Math.max(2, Math.min(600, Number(page?.duration) || 5)),
    textBlocks: blocks,
  };
}

/**
 * 按导入时记录的 series/chapter 元数据切分页面。
 * 一次导入并翻译多章时，每一章分别归柜，而不是合成一个章节。
 */
export function groupPagesByChapter(pages = []) {
  const list = Array.isArray(pages) ? pages : [];
  const byKey = new Map();
  const groups = [];
  for (const page of list) {
    const chapter = String(page?.chapter || "").trim();
    const series = String(page?.series || "").trim();
    const key = chapter || series ? `${series}\u0000${chapter}` : "__untitled__";
    let group = byKey.get(key);
    if (!group) {
      group = { key, seriesTitle: series, chapterLabel: chapter, pages: [] };
      byKey.set(key, group);
      groups.push(group);
    }
    group.pages.push(page);
  }
  return groups;
}

/**
 * 合并同一章节的多次归档：
 * - 整章重译（页面 id 全部不同）时整体替换；
 * - 单页重试/补译（部分 id 与已归档页面重合）时按 id 覆盖，保留其余页面。
 */
function mergeChapterPages(existing = [], incoming = []) {
  if (!existing.length) return incoming;
  if (incoming.length >= existing.length) return incoming;
  const incomingById = new Map(incoming.map((page) => [page.id, page]));
  const overlap = existing.filter((page) => incomingById.has(page.id)).length;
  if (!overlap) return incoming;
  const merged = existing.map((page) => incomingById.get(page.id) || page);
  for (const page of incoming) {
    if (!existing.some((item) => item.id === page.id)) merged.push(page);
  }
  return merged;
}

function chapterBrief(chapter) {  return {
    id: chapter.id,
    title: chapter.title,
    label: chapter.label,
    key: chapter.key,
    order: chapter.order,
    pageCount: chapter.pageCount,
    translatedCount: chapter.translatedCount,
    cover: chapter.cover || chapter.pages?.[0]?.url || "",
    createdAt: chapter.createdAt,
    updatedAt: chapter.updatedAt,
  };
}

function seriesBrief(series) {
  const pageCount = series.chapters.reduce((sum, chapter) => sum + chapter.pageCount, 0);
  const translatedCount = series.chapters.reduce((sum, chapter) => sum + chapter.translatedCount, 0);
  return {
    id: series.id,
    title: series.title,
    cover: series.cover || series.chapters[0]?.cover || "",
    chapterCount: series.chapters.length,
    pageCount,
    translatedCount,
    createdAt: series.createdAt,
    updatedAt: series.updatedAt,
    chapters: [...series.chapters]
      .sort((a, b) => a.order - b.order)
      .map(chapterBrief),
  };
}

/**
 * 归档一个章节到漫画柜。返回归档结果，没有任何译文时返回 null。
 */
export function createLibraryStore({ dataDirectory }) {
  const libraryFile = path.join(dataDirectory, "library.json");
  let cache = null;
  let loading = null;
  let writeChain = Promise.resolve();

  function normalize(raw) {
    const seriesList = Array.isArray(raw?.series) ? raw.series : [];
    return {
      version: 1,
      series: seriesList
        .filter((series) => series && typeof series === "object")
        .map((series) => ({
          id: String(series.id || randomUUID()),
          title: String(series.title || "未命名作品").slice(0, 160),
          key: String(series.key || titleKey(series.title)),
          cover: String(series.cover || ""),
          aliases: Array.isArray(series.aliases) ? series.aliases.map(String) : [],
          createdAt: String(series.createdAt || new Date().toISOString()),
          updatedAt: String(series.updatedAt || new Date().toISOString()),
          chapters: (Array.isArray(series.chapters) ? series.chapters : [])
            .filter((chapter) => chapter && typeof chapter === "object")
            .map((chapter) => {
              const pages = (Array.isArray(chapter.pages) ? chapter.pages : []).map(shelfPage);
              const label = String(chapter.label || "正文").slice(0, 60);
              return {
                id: String(chapter.id || randomUUID()),
                title: String(chapter.title || label).slice(0, 200),
                label,
                key: String(chapter.key || chapterKeyOf(label)),
                order: Number.isFinite(Number(chapter.order)) ? Number(chapter.order) : chapterOrderOf(label),
                pageCount: pages.length,
                translatedCount: countTranslated(pages),
                cover: String(chapter.cover || pages[0]?.url || ""),
                source: String(chapter.source || ""),
                createdAt: String(chapter.createdAt || new Date().toISOString()),
                updatedAt: String(chapter.updatedAt || new Date().toISOString()),
                pages,
              };
            })
            .sort((a, b) => a.order - b.order),
        })),
    };
  }

  async function load() {
    if (cache) return cache;
    if (!loading) {
      loading = (async () => {
        await mkdir(dataDirectory, { recursive: true });
        try {
          cache = normalize(JSON.parse(await readFile(libraryFile, "utf8")));
        } catch (error) {
          if (error.code !== "ENOENT") throw error;
          cache = { version: 1, series: [] };
        }
        return cache;
      })().finally(() => { loading = null; });
    }
    return loading;
  }

  function update(change) {
    // 只在落盘后发布修改，写入失败时保留上一次成功提交的缓存。
    const write = writeChain.then(async () => {
      const library = structuredClone(await load());
      const result = change(library);
      if (!result) return result;
      const temporary = `${libraryFile}.${randomUUID()}.tmp`;
      try {
        await writeFile(temporary, JSON.stringify(library, null, 2), "utf8");
        await rename(temporary, libraryFile);
      } catch (error) {
        await rm(temporary, { force: true }).catch(() => {});
        console.error("保存漫画柜失败：", error.message);
        throw error;
      }
      cache = library;
      return result;
    });
    writeChain = write.catch(() => {});
    return write;
  }

  function addChapter(
    library,
    {
      title = "",
      seriesTitle = "",
      chapterLabel = "",
      pages = [],
      source = "",
      requireTranslation = true,
      skipTranslated = false,
    } = {},
    archivedPages,
  ) {
    const input = Array.isArray(pages) ? pages : [];
    const list = input.map(shelfPage).filter((page) => page.url);
    if (!list.length) return null;
    // 导入流程允许先把未翻译的章节存柜；手动归档仍要求有译文。
    if (requireTranslation && !countTranslated(list)) return null;
    const metaSeries = input.map((page) => String(page?.series || "").trim()).find(Boolean);
    const metaChapter = input.map((page) => String(page?.chapter || "").trim()).find(Boolean);
    const candidateTitle = cleanSpaces(title) || chapterTitleFromPages(input);
    const parsed = parseChapterTitle(metaChapter || candidateTitle);
    const parsedCandidate = parseChapterTitle(candidateTitle);

    const resolvedSeriesTitle =
      cleanSpaces(seriesTitle) ||
      metaSeries ||
      parsedCandidate.seriesTitle ||
      (parsed.chapterLabel ? "" : candidateTitle) ||
      "未命名作品";
    const resolvedLabel =
      // 先取标题里解析出的「第10話」：Pixiv 等来源的 chapter 元数据是整条作品名，
      // 直接当章节名会让柜里的章节列表既难读、也无法按话数排序。
      parsed.chapterLabel ||
      cleanSpaces(chapterLabel) ||
      metaChapter ||
      (candidateTitle && titleKey(candidateTitle) !== titleKey(resolvedSeriesTitle) ? candidateTitle : "") ||
      "正文";

    const seriesKey = titleKey(resolvedSeriesTitle);
    let series = library.series.find((item) => item.key === seriesKey || item.aliases.includes(seriesKey));
    const now = new Date().toISOString();
    if (!series) {
      series = {
        id: randomUUID(),
        title: resolvedSeriesTitle,
        key: seriesKey,
        cover: list[0]?.url || "",
        aliases: [],
        createdAt: now,
        updatedAt: now,
        chapters: [],
      };
      library.series.unshift(series);
    }

    const key = chapterKeyOf(resolvedLabel);
    let chapter = series.chapters.find((item) => item.key === key);
    // 重复导入同一章时不要再下载一遍覆盖译文：已有译文的章节直接跳过。
    if (skipTranslated && chapter && chapter.translatedCount > 0)
      return {
        seriesId: series.id,
        seriesTitle: series.title,
        chapterId: chapter.id,
        chapterLabel: chapter.label,
        skipped: "translated",
      };
    const created = !chapter;
    if (!chapter) {
      chapter = {
        id: randomUUID(),
        title: cleanSpaces(candidateTitle) || `${resolvedSeriesTitle} ${resolvedLabel}`,
        label: resolvedLabel.slice(0, 60),
        key,
        order: chapterOrderOf(resolvedLabel),
        source,
        createdAt: now,
        updatedAt: now,
        pages: [],
      };
      series.chapters.push(chapter);
    }
    chapter.title = cleanSpaces(candidateTitle) || chapter.title;
    chapter.label = resolvedLabel.slice(0, 60);
    // 单页/失败页重试只提交部分页面：按页面 id 合并，避免把整章归档覆盖成 1 页。
    chapter.pages = mergeChapterPages(chapter.pages, list);
    chapter.pageCount = chapter.pages.length;
    chapter.translatedCount = countTranslated(chapter.pages);
    chapter.cover = chapter.pages[0]?.url || chapter.cover;
    chapter.source = source || chapter.source;
    chapter.updatedAt = now;
    chapter.order = chapterOrderOf(resolvedLabel);
    series.chapters.sort((a, b) => a.order - b.order);
    series.cover = series.chapters.find((item) => item.cover)?.cover || series.cover;
    series.updatedAt = now;
    if (archivedPages) {
      const inputIds = new Set(input.filter((page) => page?.id).map((page) => String(page.id)));
      archivedPages.push({ chapter, pages: list.filter((page) => inputIds.has(page.id)) });
    }
    return {
      seriesId: series.id,
      seriesTitle: series.title,
      chapterId: chapter.id,
      chapterLabel: chapter.label,
      chapterTitle: chapter.title,
      created,
      chapterCount: series.chapters.length,
    };
  }

  function archiveChapter(options) {
    return update((library) => addChapter(library, options));
  }

  /**
   * 按章节元数据归档一次任务或项目的页面，一次保存所有章节变更。
   * 单章返回归档结果，多章返回带 items 的汇总。
   */
  async function archivePages({
    title = "",
    seriesTitle = "",
    chapterLabel = "",
    pages = [],
    source = "",
    includeArchivedPageIds = false,
    requireTranslation = true,
    skipTranslated = false,
  } = {}) {
    const list = Array.isArray(pages) ? pages : [];
    if (!list.length) return null;
    const groups = groupPagesByChapter(list);
    const single = groups.length === 1;
    return update((library) => {
      const results = [];
      const skipped = [];
      const archivedPages = includeArchivedPageIds ? [] : null;
      for (const group of groups) {
        // 多章任务中，没有作品/章节信息的页面无法判断归属，跳过以免生成「未命名作品」。
        if (!single && !group.seriesTitle && !group.chapterLabel) continue;
        const directTitle = [group.seriesTitle, group.chapterLabel].filter(Boolean).join(" ");
        const result = addChapter(
          library,
          {
            title: group.chapterLabel || group.seriesTitle ? directTitle : single ? title : "",
            seriesTitle: group.seriesTitle || (single ? seriesTitle : ""),
            chapterLabel: group.chapterLabel || (single ? chapterLabel : ""),
            pages: group.pages,
            source,
            requireTranslation,
            skipTranslated,
          },
          archivedPages,
        );
        if (result?.skipped) {
          skipped.push({
            seriesId: result.seriesId,
            seriesTitle: result.seriesTitle,
            chapterId: result.chapterId,
            chapterLabel: result.chapterLabel,
          });
          continue;
        }
        if (result) results.push(result);
      }
      // 全部跳过（重复导入已翻译的章节）时也要返回结果，便于前端提示。
      if (!results.length) return skipped.length ? { count: 0, skippedCount: skipped.length, skipped } : null;
      const result = results.length === 1 ? results[0] : summarizeArchives(results);
      if (skipped.length) {
        result.skippedCount = skipped.length;
        result.skipped = skipped;
      }
      if (archivedPages) {
        // 不同分组可能归到同一个章节。只报告各章节最终保留的页面。
        result.archivedPageIds = [...new Set(archivedPages.flatMap(({ chapter, pages }) =>
          pages.filter((page) => chapter.pages.includes(page)).map((page) => page.id),
        ))];
      }
      return result;
    });
  }

  function findSeries(id) {
    return cache?.series.find((series) => series.id === id) || null;
  }

  return { libraryFile, load, update, archiveChapter, archivePages, findSeries, normalize };
}

function summarizeArchives(results) {
  const seriesTitles = [...new Set(results.map((item) => item.seriesTitle))];
  return {
    seriesId: results[0].seriesId,
    seriesTitle:
      seriesTitles.length === 1
        ? seriesTitles[0]
        : `${seriesTitles[0]} 等 ${seriesTitles.length} 部作品`,
    chapterId: results[0].chapterId,
    chapterLabel: `${results.length} 个章节`,
    count: results.length,
    items: results.map((item) => ({
      seriesId: item.seriesId,
      seriesTitle: item.seriesTitle,
      chapterId: item.chapterId,
      chapterLabel: item.chapterLabel,
    })),
  };
}

export function registerLibraryRoutes(app, store) {
  app.get("/api/library", async (_req, res, next) => {
    try {
      const library = await store.load();
      res.json({
        series: [...library.series]
          .sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)))
          .map(seriesBrief),
      });
    } catch (error) {
      next(error);
    }
  });

  app.get("/api/library/:seriesId", async (req, res, next) => {
    try {
      const library = await store.load();
      const series = store.findSeries(String(req.params.seriesId));
      if (!series) return res.status(404).json({ error: "漫画柜中没有这部作品。" });
      res.json(seriesBrief(series));
    } catch (error) {
      next(error);
    }
  });

  app.get("/api/library/:seriesId/chapters/:chapterId", async (req, res, next) => {
    try {
      const library = await store.load();
      const series = store.findSeries(String(req.params.seriesId));
      if (!series) return res.status(404).json({ error: "漫画柜中没有这部作品。" });
      const chapter = series.chapters.find((item) => item.id === req.params.chapterId);
      if (!chapter) return res.status(404).json({ error: "作品中没有这个章节。" });
      res.json({ ...chapterBrief(chapter), seriesId: series.id, seriesTitle: series.title, pages: chapter.pages });
    } catch (error) {
      next(error);
    }
  });

  /**
   * 一次读取多个章节的页面，按请求顺序拼接，并补写作品/章节元数据。
   * 漫画柜勾选章节后用它把页面载入工作台。
   */
  app.post("/api/library/chapters", async (req, res, next) => {
    try {
      const requested = Array.isArray(req.body?.chapters) ? req.body.chapters : [];
      if (!requested.length) return res.status(400).json({ error: "请选择要载入的章节。" });
      const library = await store.load();
      const pages = [];
      const chapters = [];
      for (const item of requested) {
        const series = library.series.find((entry) => entry.id === String(item?.seriesId || ""));
        const chapter = series?.chapters.find((entry) => entry.id === String(item?.chapterId || ""));
        if (!series || !chapter?.pages.length) continue;
        chapters.push({
          seriesId: series.id,
          seriesTitle: series.title,
          chapterId: chapter.id,
          label: chapter.label,
          pageCount: chapter.pageCount,
          translatedCount: chapter.translatedCount,
        });
        for (const page of chapter.pages)
          pages.push({ ...page, imageUrl: page.url, series: series.title, chapter: chapter.label });
      }
      if (!pages.length) return res.status(400).json({ error: "所选章节没有可载入的页面。" });
      res.json({ pages, chapters });
    } catch (error) {
      next(error);
    }
  });

  app.post("/api/library/archive", async (req, res, next) => {
    try {
      const pages = Array.isArray(req.body?.pages) ? req.body.pages : [];
      if (!pages.length) return res.status(400).json({ error: "没有可归档的漫画页。" });
      // 归档不设页数/章节上限：导入与手动存入都按实际内容整章入库。
      const result = await store.archivePages({
        title: String(req.body?.title || "").slice(0, 200),
        seriesTitle: String(req.body?.seriesTitle || "").slice(0, 160),
        chapterLabel: String(req.body?.chapterLabel || "").slice(0, 60),
        pages,
        source: "manual",
        includeArchivedPageIds: true,
      });
      if (!result)
        return res.status(400).json({ error: "这一章还没有译文，翻译完成后再存入漫画柜。" });
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  app.patch("/api/library/:seriesId", async (req, res, next) => {
    try {
      const title = cleanSpaces(req.body?.title).slice(0, 160);
      const result = await store.update((library) => {
        const series = library.series.find((item) => item.id === req.params.seriesId);
        if (!series) return null;
        if (!title) return undefined;
        const key = titleKey(title);
        const merged = library.series.find((item) => item !== series && item.key === key);
        if (merged) {
          for (const chapter of series.chapters) {
            const existing = merged.chapters.find((item) => item.key === chapter.key);
            if (existing) Object.assign(existing, chapter, { id: existing.id });
            else merged.chapters.push(chapter);
          }
          merged.chapters.sort((a, b) => a.order - b.order);
          merged.updatedAt = new Date().toISOString();
          merged.cover = merged.chapters.find((item) => item.cover)?.cover || merged.cover;
          library.series = library.series.filter((item) => item !== series);
          return { id: merged.id, title: merged.title, merged: true };
        }
        series.title = title;
        series.key = key;
        series.updatedAt = new Date().toISOString();
        return { id: series.id, title: series.title, merged: false };
      });
      if (result === null) return res.status(404).json({ error: "漫画柜中没有这部作品。" });
      if (!result) return res.status(400).json({ error: "作品名称不能为空。" });
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  app.delete("/api/library/:seriesId/chapters/:chapterId", async (req, res, next) => {
    try {
      const result = await store.update((library) => {
        const series = library.series.find((item) => item.id === req.params.seriesId);
        if (!series) return null;
        const index = series.chapters.findIndex((item) => item.id === req.params.chapterId);
        if (index < 0) return undefined;
        series.chapters.splice(index, 1);
        if (!series.chapters.length) {
          library.series = library.series.filter((item) => item !== series);
        } else {
          series.updatedAt = new Date().toISOString();
          series.cover = series.chapters.find((item) => item.cover)?.cover || series.cover;
        }
        return { ok: true, seriesRemoved: !series.chapters.length };
      });
      if (result === null) return res.status(404).json({ error: "漫画柜中没有这部作品。" });
      if (!result) return res.status(404).json({ error: "作品中没有这个章节。" });
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  app.delete("/api/library/:seriesId", async (req, res, next) => {
    try {
      const result = await store.update((library) => {
        const series = library.series.find((item) => item.id === req.params.seriesId);
        if (!series) return null;
        library.series = library.series.filter((item) => item !== series);
        return { ok: true };
      });
      if (!result) return res.status(404).json({ error: "漫画柜中没有这部作品。" });
      res.json(result);
    } catch (error) {
      next(error);
    }
  });
}
