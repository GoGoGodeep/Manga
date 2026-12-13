const ICONS = {
  panels:
    '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M9 9h12"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4 4"/>',
  layers:
    '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
  settings:
    '<circle cx="12" cy="12" r="3"/><path d="m10 3-1 3-3 1-3-1-1 3 2 3-1 3 2 3 3-1 3 2 3-1 3 1 2-3-1-3 2-3-2-3-3 1-2-3Z"/>',
  folder:
    '<path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H10l2 2h6.5A2.5 2.5 0 0 1 21 9.5v8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5v-10Z"/><path d="M3.5 10h17"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  download: '<path d="M12 3v12m0 0 5-5m-5 5-5-5M5 16v4h14v-4"/>',
  upload: '<path d="M12 16V4m0 0L7 9m5-5 5 5M4 16v4h16v-4"/>',
  image:
    '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
  "play-square":
    '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m10 8 6 4-6 4V8Z"/>',
  maximize: '<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
  play: '<path d="m8 5 12 7-12 7V5Z"/>',
  pause: '<path d="M8 5h3v14H8zM15 5h3v14h-3z"/>',
  "skip-back": '<path d="M5 5v14m14-13L8 12l11 6V6Z"/>',
  "skip-forward": '<path d="M19 5v14M5 6l11 6-11 6V6Z"/>',
  volume:
    '<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7m3-10a9 9 0 0 1 0 13"/>',
  muted: '<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="m16 9 6 6m0-6-6 6"/>',
  headphones:
    '<path d="M3 14v-3a9 9 0 0 1 18 0v3M3 14h4v6H5a2 2 0 0 1-2-2v-4Zm18 0h-4v6h2a2 2 0 0 0 2-2v-4Z"/>',
  sparkles:
    '<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-2-5.8L4 11l6-2.2L12 3Zm7 11 1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3Z"/>',
  languages:
    '<path d="m5 8 6 6m-7 0 6-6 2-3M2 5h13M7 2h1m13 19-5-10-5 10m2-4h6"/>',
  books:
    '<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H9v18H5.5A1.5 1.5 0 0 1 4 19.5v-15Z"/><path d="M9 3h4.5A1.5 1.5 0 0 1 15 4.5v15A1.5 1.5 0 0 1 13.5 21H9"/><path d="m17 5 3.4 14.2-2.3.6L14.7 5.6"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2m-7 9v3m-4 0h8"/>',
  audio: '<path d="M12 3v18m-4-4V7m8 10V7M4 14v-4m16 4v-4"/>',
  film: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 3v18m10-18v18M3 8h4m-4 5h4m10-5h4m-4 5h4"/>',
  sliders:
    '<path d="M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M2 14h4m4-6h4m4 8h4"/>',
  check: '<path d="m5 12 5 5L20 7"/>',
  "arrow-right": '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  "arrow-up-right": '<path d="M7 17 17 7M8 7h9v9"/>',
  captions:
    '<path d="M3 5h18v14H3z"/><path d="M8 10H7a2 2 0 0 0 0 4h1m9-4h-1a2 2 0 0 0 0 4h1"/>',
  x: '<path d="m18 6-12 12M6 6l12 12"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v7m6-7v7"/>',
  "move-up": '<path d="m18 11-6-6-6 6M12 5v16"/>',
  "move-down": '<path d="m6 13 6 6 6-6M12 19V3"/>',
  checkcircle: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  xcircle: '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6m0-6-6 6"/>',
  refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.6 9a7 7 0 0 1 11.5-2L20 12M4 12l2.9 5a7 7 0 0 0 11.5-2"/>',
};
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const icon = (name) =>
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  (ICONS[name] || ICONS.sparkles) +
  "</svg>";
const escapeHTML = (value = "") =>
  String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        character
      ],
  );
const safeUrl = (value) => {
  try {
    const url = new URL(String(value || ""), location.origin);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
};
$$("[data-icon]").forEach((el) => {
  el.innerHTML = icon(el.dataset.icon);
});
const STORAGE_KEY = "mansu.project.v1";
const JOBS_KEY = "mansu.jobs.v1";
const DEMO_PAGES = [
  {
    id: "demo-1",
    url: "/assets/demo-1.jpg",
    name: "01 · 初到东京",
    original: "",
    translation: "",
    narration: "两位刚到东京的乡下人，被路边的喷水装置吸引住了。",
    duration: 6,
  },
  {
    id: "demo-2",
    url: "/assets/demo-2.jpg",
    name: "02 · 好奇观察",
    original: "",
    translation: "",
    narration: "他们凑近观察，试着弄清这个新奇玩意儿的用处。",
    duration: 6,
  },
  {
    id: "demo-3",
    url: "/assets/demo-3.jpg",
    name: "03 · 意外喷发",
    original: "",
    translation: "",
    narration: "谁知刚一摆弄，水柱突然喷出，两人顿时乱了阵脚。",
    duration: 6,
  },
];
const initialProject = {
  title: "东京初见",
  pages: DEMO_PAGES,
  selected: "demo-1",
  activeScript: "narration",
  ratio: "9:16",
  resolution: 720,
  voice: "edge-xiaoyi",
  speed: 1,
  tone: "story",
  translationModel: "",
  language: "zh-CN",
  subtitles: true,
  motion: true,
  duration: 6,
  isSample: true,
};
function readStored(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
let project = { ...initialProject, ...readStored(STORAGE_KEY, {}) };
if (!project.voice || project.voice === "local" || /^Microsoft\s/i.test(project.voice))
  project.voice = initialProject.voice;
if (!project.projectId) project.projectId = crypto.randomUUID();
if (!Array.isArray(project.pages)) project.pages = structuredClone(DEMO_PAGES);
if (!project.pages.some((page) => page.id === project.selected))
  project.selected = project.pages[0]?.id || "";
if (!["original", "translation", "narration"].includes(project.activeScript))
  project.activeScript = "narration";
if (!["local", "cloud"].includes(project.translationModel)) project.translationModel = "";
let apiStatus = { configured: false, ffmpeg: false };
let shelfImportWarned = false;
let apiSettings = {
  baseUrl: "https://api.openai.com/v1",
  visionModel: "gpt-4.1-mini",
  ttsModel: "gpt-4o-mini-tts",
  apiKey: "",
};
let searchResults = [];
let currentSearchQuery = "";
let dailyWarnings = [];
let dailyLoadedDate = "";
let dailyRequest = 0;
let currentChapterManga = null;
let activeJobs = readStored(JOBS_KEY, []);
if (!Array.isArray(activeJobs)) activeJobs = [];
let jobPolls = new Set();
const jobProgressCards = new Map();
let activeAudio = null;
let auditionUrl = "";
let playbackTimer = null;
let playbackFrame = null;
let playIndex = -1;
let playbackGeneration = 0;
let muted = false;
let saveTimer = null;
let requestBusy = false;
let importBusy = false;
let importProgressHideTimer = null;
const currentPage = () =>
  project.pages.find((page) => page.id === project.selected) ||
  project.pages[0] ||
  null;
const pageDuration = (page) => Math.max(1, Number(page.duration) || 6);
const includedPages = () => project.pages.filter((page) => page.included !== false);
const durationTotal = () =>
  project.pages.reduce((total, page) => total + pageDuration(page), 0);
const formatTime = (seconds) =>
  String(Math.floor(seconds / 60)).padStart(2, "0") +
  ":" +
  String(Math.floor(seconds % 60)).padStart(2, "0");

async function api(path, options = {}) {
  let response;
  try {
    response = await fetch(path, {
      ...options,
      headers: {
        ...(options.body instanceof FormData
          ? {}
          : { "Content-Type": "application/json" }),
        ...options.headers,
      },
    });
  } catch {
    throw new Error("无法连接本地服务，请启动漫序服务后刷新页面。");
  }
  const payload = await response.json().catch(() => ({}));
  if (!response.ok)
    throw new Error(
      payload.error || payload.message || "请求失败 (" + response.status + ")",
    );
  return payload;
}
function persistProject(immediate = false) {
  clearTimeout(saveTimer);
  const save = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(project));
      $("#save-text").textContent = "已保存";
    } catch {
      $("#save-text").textContent = "储存空间已满";
    }
  };
  if (immediate) return save();
  $("#save-text").textContent = "保存中";
  saveTimer = setTimeout(save, 180);
}
function persistJobs() {
  try {
    localStorage.setItem(JOBS_KEY, JSON.stringify(activeJobs.slice(0, 30)));
  } catch {
    /* Project state still remains usable. */
  }
}
function toast(message, type = "success") {
  const item = document.createElement("div");
  item.className = "toast" + (type === "error" ? " error" : "");
  item.innerHTML =
    icon(type === "error" ? "xcircle" : "checkcircle") +
    "<span>" +
    escapeHTML(message) +
    "</span>";
  $("#toast-stack").append(item);
  setTimeout(() => item.remove(), 5000);
}
function showError(error) {
  toast(error instanceof Error ? error.message : String(error), "error");
}
function updateImportProgress(message, percent = null, title = "正在导入漫画") {
  clearTimeout(importProgressHideTimer);
  const panel = $("#manga-import-progress");
  const track = $("#manga-import-progress-track");
  const value = percent == null ? null : Math.max(0, Math.min(100, Math.round(percent)));
  panel.hidden = false;
  $("#manga-import-progress-title").textContent = title;
  $("#manga-import-progress-message").textContent = message;
  $("#manga-import-progress-value").textContent = value == null ? "" : `${value}%`;
  track.classList.toggle("indeterminate", value == null);
  if (value == null) track.removeAttribute("aria-valuenow");
  else track.setAttribute("aria-valuenow", String(value));
  $("#manga-import-progress-fill").style.width = `${value ?? 0}%`;
}
function finishImportProgress(message, failed = false) {
  updateImportProgress(message, failed ? 0 : 100, failed ? "导入失败" : "导入完成");
  importProgressHideTimer = setTimeout(() => {
    $("#manga-import-progress").hidden = true;
  }, failed ? 4500 : 1500);
}
function monitorRemoteImport(progressId) {
  let active = true;
  void (async () => {
    while (active) {
      await new Promise((resolve) => setTimeout(resolve, 650));
      if (!active) return;
      try {
        const progress = await api("/api/import/progress/" + encodeURIComponent(progressId));
        if (!active) return;
        updateImportProgress(progress.message || "正在下载漫画页面…", progress.progress, "正在导入漫画");
        if (progress.done) return;
      } catch {
        // The import route creates its progress record after validating the source.
      }
    }
  })();
  return () => { active = false; };
}
function openDialog(dialog) {
  if (!dialog.open) dialog.showModal();
}
function closeDialog(dialog) {
  if (dialog.open) dialog.close();
}
/** 统一的删除确认弹窗，返回用户是否确认。 */
let confirmResolve = null;
function askConfirm({ title = "确认操作", message = "", okText = "删除", danger = true } = {}) {
  return new Promise((resolve) => {
    const dialog = $("#confirm-dialog");
    const ok = $("#confirm-ok");
    if (dialog.open) {
      resolve(false);
      return;
    }
    $("#confirm-title").textContent = title;
    $("#confirm-message").textContent = message;
    ok.textContent = okText;
    ok.classList.toggle("danger", danger);
    ok.classList.toggle("secondary", !danger);
    confirmResolve = resolve;
    openDialog(dialog);
    setTimeout(() => ok.focus(), 40);
  });
}
function settleConfirm(value) {
  const resolve = confirmResolve;
  confirmResolve = null;
  closeDialog($("#confirm-dialog"));
  if (resolve) resolve(value);
}
$("#confirm-ok").addEventListener("click", () => settleConfirm(true));
$("#confirm-cancel").addEventListener("click", () => settleConfirm(false));
$("#confirm-close").addEventListener("click", () => settleConfirm(false));
$("#confirm-dialog").addEventListener("cancel", (event) => {
  event.preventDefault();
  settleConfirm(false);
});
$("#confirm-dialog").addEventListener("close", () => {
  if (confirmResolve) settleConfirm(false);
});
function switchView(view) {
  $$(".nav-item[data-view]").forEach((item) =>
    item.classList.toggle("active", item.dataset.view === view),
  );
  $$(".view").forEach((section) => {
    section.hidden = section.id !== "view-" + view;
  });
  $("#job-progress-list").hidden = view === "jobs";
  if (view === "jobs") renderJobs();
  if (view === "search" && dailyLoadedDate !== shanghaiDate()) loadDailyManga();
  if (view === "translation") renderTranslationView();
  if (view === "library") void loadLibrary();
}
function shanghaiDate() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}
function renderPageList(updateTranslationEditor = true) {
  $("#page-list").innerHTML = project.pages
    .map((page, index) => {
      const status = page.audioUrl
        ? icon("audio") + "已配音"
        : page.translation
          ? "已翻译"
          : project.isSample
            ? "示例解说"
            : "待处理";
      return (
        '<article class="page-card' +
        (page.id === project.selected ? " active" : "") +
        '" data-page-id="' +
        escapeHTML(page.id) +
        '" role="button" tabindex="0" aria-current="' +
        (page.id === project.selected) +
        '" draggable="true" aria-label="选择分镜 ' +
        (index + 1) +
        '"><div class="page-card-visual"><img src="' +
        escapeHTML(safeUrl(page.url)) +
        '" alt="" loading="lazy"><button type="button" class="page-include" data-action="include" aria-pressed="' +
        (page.included !== false) +
        '">' + (page.included !== false ? '用于视频' : '已跳过') +
        '</button><span class="page-number">' +
        String(index + 1).padStart(2, "0") +
        '</span><span class="page-status">' +
        status +
        '</span><span class="page-duration">' +
        pageDuration(page) +
        's</span></div><div class="page-card-details"><span class="page-card-title" title="' +
        escapeHTML(page.name) +
        '">' +
        escapeHTML(page.name || "分镜 " + (index + 1)) +
        '</span><span class="page-card-tools"><button type="button" title="上移" data-action="up" aria-label="上移分镜">' +
        icon("move-up") +
        '</button><button type="button" title="下移" data-action="down" aria-label="下移分镜">' +
        icon("move-down") +
        '</button><button type="button" title="删除" data-action="delete" aria-label="删除分镜">' +
        icon("trash") +
        "</button></span></div></article>"
      );
    })
    .join("");
  $("#page-count").textContent = String(project.pages.length).padStart(2, "0");
  $("#total-duration").textContent =
    includedPages().length + " / " + project.pages.length + " 页用于视频 · " + formatTime(includedPages().reduce((sum, page) => sum + pageDuration(page), 0));
  $("#empty-stage").hidden = project.pages.length > 0;
  $("#video-frame").hidden = project.pages.length === 0;
  updatePreview();
  renderTranslationView(updateTranslationEditor);
}
function translationBlocks(page) {
  return Array.isArray(page?.textBlocks) ? page.textBlocks : [];
}
/** 页面是否已有译文，口径与服务端、漫画柜一致；翻译失败的页面不算。 */
function pageHasTranslation(page) {
  if (!page || page.translationError) return false;
  if (String(page.translation || "").trim()) return true;
  return translationBlocks(page).some((block) => block.translation?.trim());
}
const MAX_TRANSLATION_BOX_AREA = 700_000;
function translationBox(block) {
  const x = Number(block?.x);
  const y = Number(block?.y);
  const rawWidth = Number(block?.width);
  const rawHeight = Number(block?.height);
  if (![x, y, rawWidth, rawHeight].every(Number.isFinite)) return null;
  if (x < 0 || y < 0 || x >= 1000 || y >= 1000 || rawWidth < 1 || rawHeight < 1)
    return null;
  const width = Math.min(rawWidth, 1000 - x);
  const height = Math.min(rawHeight, 1000 - y);
  if (width < 1 || height < 1 || width * height > MAX_TRANSLATION_BOX_AREA)
    return null;
  return { x, y, width, height };
}
function positionedTranslationBlocks(page) {
  return translationBlocks(page).flatMap((block) => {
    const box = translationBox(block);
    return box ? [{ ...block, ...box }] : [];
  });
}
function skippedTranslationBlockCount(page) {
  const translatedCount = translationBlocks(page).filter((block) => block.translation?.trim()).length;
  const positionedCount = positionedTranslationBlocks(page).filter((block) => block.translation?.trim()).length;
  return Math.max(Number(page?.textBlockWarningCount) || 0, translatedCount - positionedCount);
}
function wrapTranslationText(context, text, maxWidth) {
  const lines = [];
  const wordCharacters = /[A-Za-z0-9@#&'’._!?%+/:-]/;
  for (const paragraph of String(text || "").split("\n")) {
    const tokens = [];
    let buffer = "";
    for (const character of paragraph) {
      if (wordCharacters.test(character)) buffer += character;
      else {
        if (buffer) {
          tokens.push(buffer);
          buffer = "";
        }
        tokens.push(character);
      }
    }
    if (buffer) tokens.push(buffer);
    let line = "";
    for (const token of tokens) {
      const candidate = line + token;
      if (line && context.measureText(candidate).width > maxWidth) {
        lines.push(line.replace(/\s+$/, ""));
        line = token.replace(/^\s+/, "");
      } else line = candidate;
    }
    lines.push(line.replace(/\s+$/, "") || " ");
  }
  return lines;
}
const translationFontFamily = '"Noto Sans CJK SC", "Microsoft YaHei", sans-serif';
const translationMeasure = document.createElement("canvas").getContext("2d");
const inkRegionCache = new Map();

/** 在给定框内挑选能完整容纳译文的最大字号。 */
function fitTranslationText(text, boxWidth, boxHeight, maxFontSize = 96, minFontSize = 6) {
  const value = String(text || "").trim();
  if (!value || !(boxWidth > 0) || !(boxHeight > 0)) return { fontSize: 0, lines: [] };
  const limitWidth = boxWidth * 0.96;
  const limitHeight = boxHeight * 0.98;
  let fontSize = Math.min(maxFontSize, Math.max(minFontSize, Math.min(boxWidth, boxHeight) * 0.68));
  let lines = [];
  while (fontSize >= minFontSize) {
    translationMeasure.font = `700 ${fontSize}px ${translationFontFamily}`;
    lines = wrapTranslationText(translationMeasure, value, limitWidth);
    const widest = lines.reduce((max, line) => Math.max(max, translationMeasure.measureText(line).width), 0);
    const needed = lines.length * fontSize * 1.22;
    if (widest <= limitWidth && needed <= limitHeight) break;
    fontSize -= fontSize > 18 ? Math.max(1, fontSize * 0.07) : 0.5;
  }
  return { fontSize: Math.max(minFontSize, fontSize), lines };
}

/* 译文排版统一在「页面宽度 = 1000 单位」的归一化空间里计算：字号和换行只由原文位置框决定，
   不随屏幕上的显示尺寸变化，漫画柜阅读器、漫画翻译页与工作台预览因此显示一致。 */
const TRANSLATION_PAGE_UNITS = 1000;
const TRANSLATION_MAX_FONT_UNITS = 70; // 字号上限 = 页面宽度的 7%
const TRANSLATION_MIN_FONT_UNITS = 13;
function fitTranslationInPage(text, box, pageHeightRatio) {
  return fitTranslationText(
    text,
    box.width,
    box.height * pageHeightRatio,
    TRANSLATION_MAX_FONT_UNITS,
    TRANSLATION_MIN_FONT_UNITS,
  );
}

function dilateMask(source, width, height, radius) {
  const rows = new Uint8Array(width * height);
  const rowPrefix = new Uint32Array(width + 1);
  for (let y = 0; y < height; y += 1) {
    const offset = y * width;
    rowPrefix[0] = 0;
    for (let x = 0; x < width; x += 1) rowPrefix[x + 1] = rowPrefix[x] + source[offset + x];
    for (let x = 0; x < width; x += 1) {
      const start = Math.max(0, x - radius);
      const end = Math.min(width, x + radius + 1);
      rows[offset + x] = rowPrefix[end] - rowPrefix[start] > 0 ? 1 : 0;
    }
  }
  const result = new Uint8Array(width * height);
  const columnPrefix = new Uint32Array(height + 1);
  for (let x = 0; x < width; x += 1) {
    columnPrefix[0] = 0;
    for (let y = 0; y < height; y += 1) columnPrefix[y + 1] = columnPrefix[y] + rows[y * width + x];
    for (let y = 0; y < height; y += 1) {
      const start = Math.max(0, y - radius);
      const end = Math.min(height, y + radius + 1);
      result[y * width + x] = columnPrefix[end] - columnPrefix[start] > 0 ? 1 : 0;
    }
  }
  return result;
}

/** 遍历二值掩码中的 8 邻接连通域。 */
function eachComponent(mask, width, height, handle) {
  const visited = new Uint8Array(mask.length);
  const stack = new Int32Array(mask.length);
  for (let start = 0; start < mask.length; start += 1) {
    if (!mask[start] || visited[start]) continue;
    let top = 1;
    stack[0] = start;
    visited[start] = 1;
    let minX = width;
    let minY = height;
    let maxX = 0;
    let maxY = 0;
    let count = 0;
    while (top > 0) {
      top -= 1;
      const index = stack[top];
      const x = index % width;
      const y = (index - x) / width;
      count += 1;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
      for (let dy = -1; dy <= 1; dy += 1) {
        const nextY = y + dy;
        if (nextY < 0 || nextY >= height) continue;
        for (let dx = -1; dx <= 1; dx += 1) {
          const nextX = x + dx;
          if (nextX < 0 || nextX >= width) continue;
          const next = nextY * width + nextX;
          if (!mask[next] || visited[next]) continue;
          visited[next] = 1;
          stack[top] = next;
          top += 1;
        }
      }
    }
    handle({ minX, minY, maxX, maxY, count });
  }
}

/** 本地检测画面中的文字笔画团块，用于校正视觉模型给的粗糙坐标。 */
async function detectInkRegions(image) {
  if (!image?.naturalWidth) return null;
  const key = image.currentSrc || image.src || "";
  if (inkRegionCache.has(key)) return inkRegionCache.get(key);
  const width = Math.max(80, Math.round(image.naturalWidth * Math.min(1, 640 / image.naturalWidth)));
  const height = Math.max(80, Math.round((image.naturalHeight * width) / image.naturalWidth));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  let pixels;
  try {
    context.drawImage(image, 0, 0, width, height);
    pixels = context.getImageData(0, 0, width, height).data;
  } catch {
    inkRegionCache.set(key, null);
    return null;
  }
  const ink = new Uint8Array(width * height);
  for (let index = 0; index < ink.length; index += 1) {
    const offset = index * 4;
    if (pixels[offset + 3] < 96) continue;
    const luma = pixels[offset] * 0.299 + pixels[offset + 1] * 0.587 + pixels[offset + 2] * 0.114;
    if (luma < 152) ink[index] = 1;
  }
  // 只保留“笔画大小”的小团块，去掉人物、网点、粗黑块等画面细节。
  const strokeMask = new Uint8Array(ink.length);
  const strokeLimit = Math.max(18, Math.round(width * 0.05));
  const strokes = [];
  eachComponent(ink, width, height, (component) => {
    const boxWidth = component.maxX - component.minX + 1;
    const boxHeight = component.maxY - component.minY + 1;
    if (component.count < 3 || component.count > strokeLimit * strokeLimit * 0.6) return;
    if (boxWidth > strokeLimit || boxHeight > strokeLimit) return;
    if (Math.max(boxWidth / boxHeight, boxHeight / boxWidth) > 8) return;
    strokes.push({
      x: (component.minX + boxWidth / 2),
      y: (component.minY + boxHeight / 2),
      size: Math.max(boxWidth, boxHeight),
    });
    for (let y = component.minY; y <= component.maxY; y += 1) {
      const offset = y * width;
      for (let x = component.minX; x <= component.maxX; x += 1)
        if (ink[offset + x]) strokeMask[offset + x] = 1;
    }
  });
  const merged = dilateMask(strokeMask, width, height, Math.max(3, Math.round(width * 0.012)));
  const regions = [];
  const pageArea = width * height;
  eachComponent(merged, width, height, (component) => {
    const { minX, minY, maxX, maxY } = component;
    const boxWidth = maxX - minX + 1;
    const boxHeight = maxY - minY + 1;
    const boxArea = boxWidth * boxHeight;
    if (boxWidth < 8 || boxHeight < 8) return;
    if (boxArea > pageArea * 0.2) return;
    let inkCount = 0;
    let lumaSum = 0;
    let lumaCount = 0;
    for (let y = minY; y <= maxY; y += 1) {
      const offset = y * width;
      for (let x = minX; x <= maxX; x += 1) {
        const index = offset + x;
        inkCount += ink[index];
        const pixel = index * 4;
        lumaSum += pixels[pixel] * 0.299 + pixels[pixel + 1] * 0.587 + pixels[pixel + 2] * 0.114;
        lumaCount += 1;
      }
    }
    const density = inkCount / boxArea;
    if (density < 0.04 || density > 0.6) return;
    // 对白通常落在浅色气泡或白底上，用背景亮度排除画面细节。
    if (lumaSum / Math.max(1, lumaCount) < 148) return;
    // 真正的文字行由多段尺寸相近的笔画构成，画面细节很少满足这一点。
    let strokeCount = 0;
    let sizeSum = 0;
    let sizeSquare = 0;
    for (const stroke of strokes) {
      if (stroke.x < minX || stroke.x > maxX || stroke.y < minY || stroke.y > maxY) continue;
      strokeCount += 1;
      sizeSum += stroke.size;
      sizeSquare += stroke.size * stroke.size;
    }
    if (strokeCount < 3) return;
    const sizeMean = sizeSum / strokeCount;
    const sizeDev = Math.sqrt(Math.max(0, sizeSquare / strokeCount - sizeMean * sizeMean));
    if (sizeDev > sizeMean * 0.75) return;
    regions.push({
      x: (minX / width) * 1000,
      y: (minY / height) * 1000,
      width: (boxWidth / width) * 1000,
      height: (boxHeight / height) * 1000,
      area: boxArea / pageArea,
      strokes: strokeCount,
    });
  });
  if (inkRegionCache.size > 60) inkRegionCache.clear();
  inkRegionCache.set(key, regions);
  return regions;
}

const regionKey = (region) =>
  `${Math.round(region.x)}:${Math.round(region.y)}:${Math.round(region.width)}:${Math.round(region.height)}`;

function padTranslationBox(target) {
  const padX = Math.min(10, Math.max(2.5, target.width * 0.1));
  const padY = Math.min(10, Math.max(2.5, target.height * 0.14));
  const x = Math.max(0, target.x - padX);
  const y = Math.max(0, target.y - padY);
  const width = Math.min(1000 - x, target.width + padX * 2);
  const height = Math.min(1000 - y, target.height + padY * 2);
  if (width < 1 || height < 1 || width * height > MAX_TRANSLATION_BOX_AREA) return null;
  return { x, y, width, height };
}

/** 模型给出的框内若包含多个文字团块（同一气泡的竖排多列），合并成一个译文框。 */
function collectContainedRegions(box, regions, used) {
  const boxArea = box.width * box.height;
  const margin = 0.12;
  const left = box.x - box.width * margin;
  const top = box.y - box.height * margin;
  const right = box.x + box.width * (1 + margin);
  const bottom = box.y + box.height * (1 + margin);
  const contained = [];
  for (const region of regions) {
    if (used.has(regionKey(region))) continue;
    const centerX = region.x + region.width / 2;
    const centerY = region.y + region.height / 2;
    if (centerX < left || centerX > right || centerY < top || centerY > bottom) continue;
    if (region.width * region.height > boxArea * 0.85) continue;
    contained.push(region);
  }
  if (!contained.length) return null;
  // 以笔画最多的团块为锚点，只合并紧邻的团块（同一气泡的多列文字）。
  const centerX = box.x + box.width / 2;
  const centerY = box.y + box.height / 2;
  const distanceToCenter = (region) =>
    Math.hypot(region.x + region.width / 2 - centerX, region.y + region.height / 2 - centerY);
  const anchor = contained.reduce((best, region) => {
    const score = (region.strokes || 0) * 1000 - distanceToCenter(region);
    return !best || score > best.score ? { region, score } : best;
  }, null).region;
  const gap = Math.max(12, Math.max(box.width, box.height) * 0.1);
  let minX = anchor.x;
  let minY = anchor.y;
  let maxX = anchor.x + anchor.width;
  let maxY = anchor.y + anchor.height;
  const merged = [anchor];
  let changed = true;
  while (changed) {
    changed = false;
    for (const region of contained) {
      if (merged.includes(region)) continue;
      const nearX = region.x <= maxX + gap && region.x + region.width >= minX - gap;
      const nearY = region.y <= maxY + gap && region.y + region.height >= minY - gap;
      if (!nearX || !nearY) continue;
      merged.push(region);
      minX = Math.min(minX, region.x);
      minY = Math.min(minY, region.y);
      maxX = Math.max(maxX, region.x + region.width);
      maxY = Math.max(maxY, region.y + region.height);
      changed = true;
    }
  }
  return { box: { x: minX, y: minY, width: maxX - minX, height: maxY - minY }, regions: merged };
}

/** 框内没有文字团块时，在附近找尺寸相近且未被占用的文字区域。 */
function findNearestRegion(box, regions, used) {
  const boxArea = box.width * box.height;
  const centerX = box.x + box.width / 2;
  const centerY = box.y + box.height / 2;
  let best = null;
  let bestScore = Infinity;
  for (const region of regions) {
    if (used.has(regionKey(region))) continue;
    const regionArea = region.width * region.height;
    if (regionArea > boxArea * 2.5 || regionArea < boxArea * 0.1) continue;
    const distance = Math.hypot(
      region.x + region.width / 2 - centerX,
      region.y + region.height / 2 - centerY,
    );
    const limit = Math.max(box.width, box.height) * 1.5;
    if (distance > limit) continue;
    const score = distance / limit;
    if (score < bestScore) {
      bestScore = score;
      best = region;
    }
  }
  return best ? { box: { ...best }, regions: [best] } : null;
}

/** 生成与原文位置贴合的译文框（含本地笔画吸附）。 */
async function translationLayout(page, image) {
  const blocks = positionedTranslationBlocks(page).filter((block) => block.translation?.trim());
  if (!blocks.length) return [];
  const regions = await detectInkRegions(image);
  const boxes = blocks.map((block) => ({
    x: block.x,
    y: block.y,
    width: block.width,
    height: block.height,
  }));
  if (!Array.isArray(regions) || !regions.length)
    return blocks.map((block, index) => ({ ...block, ...boxes[index] }));
  const used = new Set();
  const snapped = new Array(blocks.length).fill(null);
  // 第一轮：框内确实包含文字团块的，直接吸附并占用该团块。
  boxes.forEach((box, index) => {
    const match = collectContainedRegions(box, regions, used);
    if (!match) return;
    const padded = padTranslationBox(match.box);
    if (!padded) return;
    match.regions.forEach((region) => used.add(regionKey(region)));
    snapped[index] = padded;
  });
  // 第二轮：剩余框在附近找未被占用的文字区域，否则保留模型原始坐标。
  boxes.forEach((box, index) => {
    if (snapped[index]) return;
    const match = findNearestRegion(box, regions, used);
    if (!match) return;
    const padded = padTranslationBox(match.box);
    if (!padded) return;
    match.regions.forEach((region) => used.add(regionKey(region)));
    snapped[index] = padded;
  });
  return blocks.map((block, index) => ({ ...block, ...(snapped[index] || boxes[index]) }));
}
async function downloadTranslatedPage() {
  const page = currentPage();
  const image = $("#translation-image");
  if (!page || !image.complete || !image.naturalWidth)
    return showError("当前漫画页还没有加载完成。");
  const pageBlocks = translationBlocks(page).filter((block) => block.translation?.trim());
  const layout = await translationLayout(page, image);
  if (!layout.length)
    return showError(
      pageBlocks.length
        ? "译文位置框范围过大或坐标无效，无法导出，请重新翻译此页。"
        : "此页没有带位置的译文，请先翻译整篇漫画。",
    );
  const canvas = document.createElement("canvas");
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const context = canvas.getContext("2d");
  try {
    context.drawImage(image, 0, 0);
    const pageHeightRatio = canvas.height / canvas.width;
    for (const block of layout) {
      const x = (block.x / 1000) * canvas.width;
      const y = (block.y / 1000) * canvas.height;
      const width = (block.width / 1000) * canvas.width;
      const height = (block.height / 1000) * canvas.height;
      // 与页面上的译文层用同一套归一化排版，导出的图片和预览看起来一致。
      const fitted = fitTranslationInPage(block.translation, block, pageHeightRatio);
      const fontSize = (fitted.fontSize / TRANSLATION_PAGE_UNITS) * canvas.width;
      context.fillStyle = "#fffdf7";
      context.fillRect(x, y, width, height);
      if (!fitted.lines.length) continue;
      const lineHeight = fontSize * 1.22;
      context.font = `700 ${fontSize}px ${translationFontFamily}`;
      context.fillStyle = "#232323";
      context.textAlign = "center";
      context.textBaseline = "middle";
      const firstLineY = y + height / 2 - ((fitted.lines.length - 1) * lineHeight) / 2;
      fitted.lines.forEach((line, index) =>
        context.fillText(line, x + width / 2, firstLineY + index * lineHeight),
      );
    }
    const blob = await new Promise((resolve, reject) => {
      canvas.toBlob((result) => result ? resolve(result) : reject(new Error("图片生成失败。")), "image/png");
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${String(page.name || "漫画页面").replace(/[<>:"/\\|?*\u0000-\u001f]/g, "_")}-译文.png`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch {
    showError("无法导出此图片，请重新导入漫画页面后再试。");
  }
}
let translationOverlayToken = 0;
/** 译文覆盖层标记：漫画柜阅读器、漫画翻译页与工作台预览共用，保证各处显示一致。 */
function translationOverlayMarkup(layout, width, height, fallbackText = "") {
  if (!layout.length)
    return fallbackText
      ? `<p class="translation-fallback">${escapeHTML(fallbackText)}</p>`
      : "";
  const pageHeightRatio = width > 0 ? height / width : 1;
  const scale = width / TRANSLATION_PAGE_UNITS;
  return layout
    .map((block) => {
      const fitted = fitTranslationInPage(block.translation, block, pageHeightRatio);
      return `<div class="translated-block" style="left:${block.x / 10}%;top:${block.y / 10}%;width:${block.width / 10}%;height:${block.height / 10}%;font-size:${(fitted.fontSize * scale).toFixed(2)}px" aria-label="译文：${escapeHTML(block.translation)}"><span>${escapeHTML(fitted.lines.join("\n"))}</span></div>`;
    })
    .join("");
}
async function renderTranslationOverlay(page) {
  const canvas = $("#translation-canvas");
  const layer = $("#comic-translation-layer");
  if (!page || !canvas || !layer) return;
  const token = (translationOverlayToken += 1);
  const layout = await translationLayout(page, $("#translation-image"));
  if (token !== translationOverlayToken) return;
  const canvasWidth = canvas.clientWidth;
  const canvasHeight = canvas.clientHeight;
  if (!canvasWidth || !canvasHeight) return;
  layer.innerHTML = translationOverlayMarkup(layout, canvasWidth, canvasHeight);
}
function renderTranslationView(updateEditor = true) {
  const list = $("#translation-page-list");
  if (!list) return;
  const page = currentPage();
  list.innerHTML = project.pages.map((item, index) => {
    const hasText = Boolean(item.translation || translationBlocks(item).length);
    const translated = hasText || item.translationComplete;
    const failed = Boolean(item.translationError);
    const state = failed ? "翻译失败" : hasText ? "已翻译" : translated ? "已识别" : "待翻译";
    const badge = failed
      ? `<span class="translation-page-check failed">${icon("xcircle")}</span>`
      : translated
        ? `<span class="translation-page-check">${icon("checkcircle")}</span>`
        : "";
    return `<div class="translation-page-row${item.id === page?.id ? " active" : ""}" data-translation-row="${escapeHTML(item.id)}"><button class="translation-page-item${item.id === page?.id ? " active" : ""}${failed ? " failed" : ""}" type="button" data-translation-page="${escapeHTML(item.id)}" aria-current="${item.id === page?.id}" title="${escapeHTML(item.translationError || "")}"><span class="translation-page-thumb"><img src="${escapeHTML(safeUrl(item.url))}" alt="" loading="lazy">${badge}</span><span><strong>${escapeHTML(item.name || `第 ${index + 1} 页`)}</strong><small>${state}</small></span></button><button class="translation-page-delete" type="button" data-delete-translation-page="${escapeHTML(item.id)}" title="删除这一页" aria-label="删除 ${escapeHTML(item.name || `第 ${index + 1} 页`)}">${icon("trash")}</button></div>`;
  }).join("");
  $("#translation-list-count").textContent = String(project.pages.length).padStart(2, "0");
  $("#translation-page-count").textContent = `${project.pages.length} 页`;
  $("#translation-empty").hidden = Boolean(page);
  $("#translation-canvas").hidden = !page;
  $("#translation-editor").hidden = !page;
  $("#translation-current-name").textContent = page?.name || "选择一页漫画";
  const skippedBlocks = skippedTranslationBlockCount(page);
  $("#translation-canvas-hint").textContent = skippedBlocks
    ? `${skippedBlocks} 个译文位置框范围过大或无效，已跳过，请重新翻译此页`
    : "译文会覆盖原字幕位置";
  $("#translate-comic").disabled = project.pages.length === 0;
  $("#download-translated-page").disabled = !page || !positionedTranslationBlocks(page).some((block) => block.translation?.trim());
  $("#translation-add-page").disabled = false;
  renderTranslationStatus();
  $("#translation-current-progress").textContent = page
    ? `第 ${project.pages.findIndex((item) => item.id === page.id) + 1} / ${project.pages.length} 页`
    : "";
  if (!page) {
    translationOverlayToken += 1;
    const image = $("#translation-image");
    image.onload = null;
    image.removeAttribute("src");
    delete image.dataset.url;
    $("#comic-translation-layer").replaceChildren();
    $("#translation-block-list").replaceChildren();
    $("#translation-block-count").textContent = "0 段文字";
    return;
  }
  const image = $("#translation-image");
  const imageUrl = safeUrl(page.url || page.imageUrl);
  if (image.dataset.url !== imageUrl) {
    image.dataset.url = imageUrl;
    image.onload = () => renderTranslationOverlay(currentPage());
    image.src = imageUrl;
  }
  image.alt = page.name || "当前漫画页";
  if (!updateEditor) return;
  const blocks = translationBlocks(page);
  const fallback = blocks.length ? "" : (page.original || page.translation)
    ? `<article class="translation-text-card"><label>整页文本</label><div class="translation-original-text">${escapeHTML(page.original || "原文位置尚未识别")}</div><textarea data-translation-fallback aria-label="整页译文">${escapeHTML(page.translation || "")}</textarea><small>此页缺少字幕位置，请重新翻译以生成贴合原文位置的译文。</small></article>`
    : `<p class="translation-no-text">${page.translationError ? "本页翻译失败。" : page.translationComplete ? "本页没有可翻译的文字。" : "尚未识别文字。点击「翻译整篇漫画」开始识别。"}</p>`;
  $("#translation-block-list").innerHTML = blocks.map((block, index) => `<article class="translation-text-card"><label>文字 ${String(index + 1).padStart(2, "0")}</label><div class="translation-original-text">${escapeHTML(block.original || "")}</div><textarea data-translation-index="${index}" aria-label="第 ${index + 1} 段译文">${escapeHTML(block.translation || "")}</textarea></article>`).join("") || fallback;
  $("#translation-block-count").textContent = `${blocks.length || (fallback ? 1 : 0)} 段文字`;
  renderTranslationOverlay(page);
}
function renderTranslationStatus() {
  const runningJob = activeJobs.find((job) => job.projectId === project.projectId && job.type === "translate" && isRunning(job));
  $("#translate-page").disabled = !currentPage() || Boolean(runningJob);
  const latestTranslationJob = activeJobs.find((job) => job.projectId === project.projectId && job.type === "translate");
  const completedPages = project.pages.filter((item) => item.translationComplete || item.translation || translationBlocks(item).length).length;
  const failedPages = project.pages.filter((item) => item.translationError);
  let translationStatus = `已翻译 ${completedPages} / ${project.pages.length} 页`;
  if (!project.pages.length) translationStatus = "导入漫画后即可开始翻译";
  if (failedPages.length)
    translationStatus += `，${failedPages.length} 页失败（${failedPages.map((item) => item.name || "未命名页").slice(0, 3).join("、")}${failedPages.length > 3 ? " 等" : ""}）`;
  if (latestTranslationJob?.status === "failed")
    translationStatus = `翻译未完成：${latestTranslationJob.error || latestTranslationJob.message || "任务失败"}。可在任务队列重新开始。`;
  if (latestTranslationJob?.status === "cancelled")
    translationStatus = "翻译已取消，可重新开始翻译整篇漫画。";
  if (runningJob)
    translationStatus = `${runningJob.message || "正在翻译…"} ${runningJob.progress || 0}%`;
  $("#translation-status-text").textContent = translationStatus;
  const retryButton = $("#translation-retry-failed");
  retryButton.hidden = !failedPages.length || Boolean(runningJob);
  retryButton.dataset.pages = failedPages.map((item) => item.id).join(",");
}
/** 从项目中删除一页漫画（含该页译文）。 */
async function deleteTranslationPage(pageId) {
  const index = project.pages.findIndex((item) => item.id === pageId);
  if (index < 0) return;
  const page = project.pages[index];
  const label = page.name || `第 ${index + 1} 页`;
  const hasTranslation = Boolean(page.translation || translationBlocks(page).length);
  const confirmed = await askConfirm({
    title: "删除这一页漫画？",
    message: `「${label}」${hasTranslation ? "及其识别出的译文" : ""}会从项目中移除，删除后无法恢复。`,
    okText: "删除这一页",
  });
  if (!confirmed) return;
  stopPlayback();
  project.pages.splice(index, 1);
  if (project.selected === pageId)
    project.selected = project.pages[Math.max(0, index - 1)]?.id || "";
  if (!project.pages.length) project.selected = "";
  refreshProjectUI();
  persistProject();
  toast("已删除该漫画页。");
}
/* ── 漫画柜：按作品归档已翻译的章节 ─────────────────────── */
let libraryData = { series: [] };
let libraryLoaded = false;
let libraryLoading = false;
let libraryQuery = "";
let libraryOpenSeries = "";
let librarySelected = new Set();
let readerChapter = null;
let readerIndex = 0;
let readerToken = 0;

// 单次翻译任务的服务端上限是 300 页；批目标 240 页，优先在章节边界切分。
const TRANSLATE_BATCH_TARGET = 240;
const TRANSLATE_BATCH_LIMIT = 300;

function updateLibraryBadge() {
  const badge = $("#library-count");
  if (!badge) return;
  const count = libraryData.series.length;
  badge.textContent = String(count);
  badge.hidden = count === 0;
}
function shelfCoverMarkup(url, title = "") {
  const source = safeUrl(url);
  return source
    ? `<img src="${escapeHTML(source)}" alt="${escapeHTML(title)}封面" loading="lazy">`
    : `<span class="shelf-cover-empty">${icon("image")}</span>`;
}
function shelfDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return `${date.getMonth() + 1} 月 ${date.getDate()} 日`;
}
async function loadLibrary(force = false) {
  if (libraryLoading) return;
  if (libraryLoaded && !force) {
    renderLibrary();
    return;
  }
  libraryLoading = true;
  try {
    const data = await api("/api/library");
    libraryData = { series: Array.isArray(data.series) ? data.series : [] };
    libraryLoaded = true;
    updateLibraryBadge();
    renderLibrary();
  } catch (error) {
    showError(error);
  } finally {
    libraryLoading = false;
  }
}
async function refreshLibraryQuietly() {
  try {
    const data = await api("/api/library");
    libraryData = { series: Array.isArray(data.series) ? data.series : [] };
    libraryLoaded = true;
    updateLibraryBadge();
    if (!$("#view-library").hidden) renderLibrary();
  } catch {
    /* 归档成功与否不阻塞翻译流程。 */
  }
}
function filteredLibrarySeries() {
  const query = libraryQuery.trim().toLowerCase();
  if (!query) return libraryData.series;
  return libraryData.series.filter(
    (series) =>
      String(series.title || "").toLowerCase().includes(query) ||
      series.chapters.some(
        (chapter) =>
          String(chapter.label || "").toLowerCase().includes(query) ||
          String(chapter.title || "").toLowerCase().includes(query),
      ),
  );
}
function renderLibrary() {
  const grid = $("#library-grid");
  if (!grid) return;
  const visible = filteredLibrarySeries();
  const series = libraryOpenSeries
    ? libraryData.series.find((item) => item.id === libraryOpenSeries)
    : null;
  $("#library-detail").hidden = !series;
  grid.hidden = Boolean(series);
  $("#library-empty").hidden = Boolean(series) || visible.length > 0;
  $("#library-summary").hidden = Boolean(series);
  if (series) {
    renderLibraryDetail(series);
    return;
  }
  const chapterCount = libraryData.series.reduce((sum, item) => sum + item.chapterCount, 0);
  const pageCount = libraryData.series.reduce((sum, item) => sum + item.pageCount, 0);
  $("#library-summary").innerHTML = libraryData.series.length
    ? `<span>${libraryData.series.length} 部作品</span><b>·</b><span>${chapterCount} 个章节</span><b>·</b><span>${pageCount} 页已归档</span>${libraryQuery ? `<b>·</b><span>筛选出 ${visible.length} 部</span>` : ""}`
    : "";
  grid.innerHTML = visible
    .map((item) => {
      const latest = item.chapters[item.chapters.length - 1];
      const progress = item.pageCount
        ? Math.round((item.translatedCount / item.pageCount) * 100)
        : 0;
      return `<button class="shelf-card" type="button" data-library-series="${escapeHTML(item.id)}" aria-label="打开《${escapeHTML(item.title)}》">
        <span class="shelf-cover">${shelfCoverMarkup(item.cover, item.title)}<span class="shelf-cover-count">${item.chapterCount} 章</span></span>
        <span class="shelf-card-body">
          <strong title="${escapeHTML(item.title)}">${escapeHTML(item.title)}</strong>
          <small>${latest ? `最新 ${escapeHTML(latest.label)}` : "尚无章节"} · ${item.pageCount} 页</small>
          <span class="shelf-progress" aria-label="译文完成度 ${progress}%"><i style="width:${progress}%"></i></span>
        </span>
      </button>`;
    })
    .join("");
  if (libraryData.series.length && !visible.length)
    grid.innerHTML = `<p class="library-no-match">没有匹配「${escapeHTML(libraryQuery)}」的作品或章节。</p>`;
}
function libraryChapterKey(seriesId, chapterId) {
  return `${seriesId}:${chapterId}`;
}
function renderLibraryDetail(series) {
  const chapters = Array.isArray(series.chapters) ? series.chapters : [];
  // 作品被删除或章节消失时清掉失效的勾选。
  const validKeys = new Set(chapters.map((chapter) => libraryChapterKey(series.id, chapter.id)));
  librarySelected = new Set([...librarySelected].filter((key) => validKeys.has(key)));
  $("#library-detail-title").textContent = series.title;
  $("#library-detail-meta").textContent = `${chapters.length} 个章节 · ${series.pageCount} 页 · 已译 ${series.translatedCount} 页 · 最近更新 ${shelfDate(series.updatedAt)}`;
  $("#library-detail-cover").innerHTML = shelfCoverMarkup(series.cover || chapters[0]?.cover, series.title);
  $("#library-chapters").innerHTML = chapters.length
    ? chapters
        .map((chapter) => {
          const complete = chapter.pageCount > 0 && chapter.translatedCount >= chapter.pageCount;
          const state = complete
            ? `<span class="shelf-state complete">${icon("checkcircle")}已译完</span>`
            : chapter.translatedCount
              ? `<span class="shelf-state partial">已译 ${chapter.translatedCount} / ${chapter.pageCount} 页</span>`
              : `<span class="shelf-state">未翻译</span>`;
          const checked = librarySelected.has(libraryChapterKey(series.id, chapter.id));
          return `<article class="shelf-chapter${checked ? " selected" : ""}">
            <label class="shelf-chapter-check" title="勾选后可批量翻译">
              <input type="checkbox" class="shelf-check" data-series="${escapeHTML(series.id)}" data-chapter="${escapeHTML(chapter.id)}" data-pages="${Number(chapter.pageCount) || 0}" data-translated="${Number(chapter.translatedCount) || 0}" aria-label="选择 ${escapeHTML(chapter.label)}"${checked ? " checked" : ""}>
            </label>
            <button class="shelf-chapter-main" type="button" data-read-chapter="${escapeHTML(chapter.id)}" data-series="${escapeHTML(series.id)}" aria-label="阅读 ${escapeHTML(chapter.label)}">
              <span class="shelf-chapter-cover">${shelfCoverMarkup(chapter.cover, chapter.label)}</span>
              <span class="shelf-chapter-text">
                <strong>${escapeHTML(chapter.label)}</strong>
                <small>${chapter.pageCount} 页 · ${state} · ${shelfDate(chapter.updatedAt)}</small>
              </span>
            </button>
            <div class="shelf-chapter-actions">
              <button class="icon-button small" type="button" data-load-chapter="${escapeHTML(chapter.id)}" data-series="${escapeHTML(series.id)}" title="载入工作台续译" aria-label="载入工作台续译">${icon("arrow-up-right")}</button>
              <button class="icon-button small" type="button" data-delete-chapter="${escapeHTML(chapter.id)}" data-series="${escapeHTML(series.id)}" title="从漫画柜删除这一章" aria-label="从漫画柜删除这一章">${icon("trash")}</button>
            </div>
          </article>`;
        })
        .join("")
    : '<p class="library-no-match">这部作品还没有章节。</p>';
  updateLibrarySelection();
}
/** 同步漫画柜章节勾选状态与批量翻译工具条。 */
function updateLibrarySelection() {
  const boxes = $$("#library-chapters .shelf-check");
  const checked = boxes.filter((box) => box.checked);
  const pages = checked.reduce(
    (sum, box) => sum + (Number(box.dataset.pages) || 0),
    0,
  );
  $("#library-batch").hidden = boxes.length === 0;
  $("#library-batch-count").textContent = checked.length
    ? `已选 ${checked.length} 章 · ${pages} 页`
    : `共 ${boxes.length} 章，勾选章节后即可翻译`;
  $("#library-translate-selected").disabled = !checked.length;
  $$("#library-chapters .shelf-chapter").forEach((row) => {
    row.classList.toggle("selected", Boolean(row.querySelector(".shelf-check")?.checked));
  });
}
/** 勾选所有还没有译文的章节（全部已译完时等于清空）。 */
function selectUntranslatedLibraryChapters() {
  librarySelected = new Set();
  $$("#library-chapters .shelf-check").forEach((box) => {
    const complete = Number(box.dataset.translated) >= Number(box.dataset.pages);
    box.checked = !complete;
    if (box.checked) librarySelected.add(libraryChapterKey(box.dataset.series, box.dataset.chapter));
  });
  updateLibrarySelection();
}
function clearLibrarySelection() {
  librarySelected = new Set();
  $$("#library-chapters .shelf-check").forEach((box) => {
    box.checked = false;
  });
  updateLibrarySelection();
}
/** 把页面按章节边界切成不超过服务端上限的批次。 */
function splitTranslationBatches(pages) {
  const batches = [];
  let current = [];
  let chapterKeys = new Set();
  for (const page of pages) {
    const key = `${page.series || ""}\u0000${page.chapter || ""}`;
    const startsChapter = current.length > 0 && !chapterKeys.has(key);
    if (
      current.length >= TRANSLATE_BATCH_TARGET &&
      (startsChapter || current.length >= TRANSLATE_BATCH_LIMIT)
    ) {
      batches.push(current);
      current = [];
      chapterKeys = new Set();
    }
    current.push(page);
    chapterKeys.add(key);
  }
  if (current.length) batches.push(current);
  return batches;
}
/** 漫画柜勾选章节 → 载入工作台并按批翻译。 */
async function translateSelectedChapters() {
  const series = libraryData.series.find((item) => item.id === libraryOpenSeries);
  if (!series) return showError("请先打开一部作品。");
  const chapters = (series.chapters || []).filter((chapter) =>
    librarySelected.has(libraryChapterKey(series.id, chapter.id)),
  );
  if (!chapters.length) return toast("请先勾选要翻译的章节。");
  if (!translationModelAvailable(project.translationModel)) {
    const provider = project.translationModel;
    if (provider === "local") return showError("本机视觉模型未安装，请选择可用的翻译模型。");
    populateSettingsDialog();
    openDialog($("#settings-dialog"));
    return showError("请先连接视觉模型，以自动识别、翻译漫画。");
  }
  if (importBusy || requestBusy) return showError("有任务正在进行，请稍候再开始翻译。");
  let pages;
  try {
    const data = await api("/api/library/chapters", {
      method: "POST",
      body: JSON.stringify({
        chapters: chapters.map((chapter) => ({ seriesId: series.id, chapterId: chapter.id })),
      }),
    });
    pages = (Array.isArray(data.pages) ? data.pages : []).map((page) => ({
      ...page,
      series: page.series || series.title,
      chapter: page.chapter || "",
    }));
  } catch (error) {
    return showError(error);
  }
  if (!pages.length) return showError("所选章节没有可载入的页面。");
  const batches = splitTranslationBatches(pages);
  const confirmed = await askConfirm({
    title: `翻译所选 ${chapters.length} 章？`,
    message: `《${series.title}》的 ${chapters.length} 章共 ${pages.length} 页会载入工作台并开始翻译，当前工作台的 ${project.pages.length} 页分镜会被替换。${batches.length > 1 ? `\n\n共 ${pages.length} 页，将按 ${batches.length} 批依次翻译（每批不超过 ${TRANSLATE_BATCH_LIMIT} 页）。` : ""}译文完成后会自动归回本作品的对应章节。`,
    okText: "开始翻译",
    danger: false,
  });
  if (!confirmed) return;
  try {
    stopPlayback();
    project.pages = pages;
    project.title = series.title;
    project.selected = project.pages[0]?.id || "";
    project.isSample = false;
    persistProject(true);
    refreshProjectUI();
    switchView("translation");
    await startJob("translate", project.pages);
    // 已在翻译中的章节不再保持勾选，避免重复提交。
    librarySelected = new Set();
  } catch (error) {
    showError(error);
  }
}
function openLibrarySeries(seriesId) {
  if (seriesId !== libraryOpenSeries) librarySelected = new Set();
  libraryOpenSeries = seriesId;
  renderLibrary();
}
function closeLibraryDetail() {
  libraryOpenSeries = "";
  librarySelected = new Set();
  renderLibrary();
}
async function openReader(seriesId, chapterId) {
  try {
    const chapter = await api(
      `/api/library/${encodeURIComponent(seriesId)}/chapters/${encodeURIComponent(chapterId)}`,
    );
    const pages = Array.isArray(chapter.pages) ? chapter.pages : [];
    if (!pages.length) return showError("这一章没有可阅读的页面。");
    readerChapter = chapter;
    readerIndex = 0;
    $("#reader-series").textContent = chapter.seriesTitle || "";
    $("#reader-title").textContent = chapter.label || chapter.title || "章节";
    openDialog($("#library-reader-dialog"));
    renderReaderPage();
  } catch (error) {
    showError(error);
  }
}
function renderReaderPage() {
  const chapter = readerChapter;
  if (!chapter) return;
  const pages = Array.isArray(chapter.pages) ? chapter.pages : [];
  readerIndex = Math.max(0, Math.min(readerIndex, pages.length - 1));
  const page = pages[readerIndex];
  const image = $("#reader-image");
  const layer = $("#reader-layer");
  $("#reader-progress").textContent = pages.length
    ? `${readerIndex + 1} / ${pages.length}`
    : "0 / 0";
  $("#reader-prev").disabled = readerIndex <= 0;
  $("#reader-next").disabled = readerIndex >= pages.length - 1;
  layer.innerHTML = "";
  readerToken += 1;
  if (!page) {
    image.removeAttribute("src");
    return;
  }
  image.dataset.pageId = page.id || "";
  image.alt = page.name || "漫画页面";
  image.onload = () => {
    if (image.dataset.pageId === (page.id || "")) void renderReaderOverlay(page);
  };
  image.src = safeUrl(page.url);
  if (image.complete && image.naturalWidth) void renderReaderOverlay(page);
}
function readerStep(offset) {
  if (!readerChapter) return;
  const total = readerChapter.pages?.length || 0;
  const next = readerIndex + offset;
  if (next < 0 || next >= total) return;
  readerIndex = next;
  renderReaderPage();
}
async function renderReaderOverlay(page) {
  const canvas = $("#reader-canvas");
  const layer = $("#reader-layer");
  const image = $("#reader-image");
  if (!canvas || !layer || !image?.naturalWidth) return;
  const token = (readerToken += 1);
  const layout = await translationLayout(page, image);
  if (token !== readerToken) return;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!width || !height) return;
  layer.innerHTML = translationOverlayMarkup(
    layout,
    width,
    height,
    page.translation || "这一页还没有译文。",
  );
}
function closeReader() {
  readerToken += 1;
  readerChapter = null;
  readerIndex = 0;
  closeDialog($("#library-reader-dialog"));
}
async function loadChapterIntoProject(seriesId, chapterId) {
  try {
    const chapter = await api(
      `/api/library/${encodeURIComponent(seriesId)}/chapters/${encodeURIComponent(chapterId)}`,
    );
    const pages = Array.isArray(chapter.pages) ? chapter.pages : [];
    if (!pages.length) return showError("这一章没有可载入的页面。");
    // 阅读器是模态弹窗，需先关闭再弹出确认框，避免模态层叠加。
    if ($("#library-reader-dialog").open) closeReader();
    const confirmed = await askConfirm({
      title: "载入这一章？",
      message: `工作台当前的 ${project.pages.length} 页分镜会被替换为《${chapter.seriesTitle}》${chapter.label} 的 ${pages.length} 页。漫画柜中的归档不会受影响。`,
      okText: "载入工作台",
      danger: false,
    });
    if (!confirmed) return;
    stopPlayback();
    // 带上作品/章节元数据：再次「存入漫画柜」时会回到同一部作品，而不是按旧标题新建。
    project.pages = pages.map((page) => ({
      ...page,
      series: page.series || chapter.seriesTitle || "",
      chapter: page.chapter || chapter.label || "",
    }));
    project.title =
      chapter.title || `${chapter.seriesTitle || ""} ${chapter.label || ""}`.trim() || "漫画章节";
    project.selected = project.pages[0]?.id || "";
    project.isSample = false;
    persistProject();
    refreshProjectUI();
    closeReader();
    switchView("translation");
    toast(`已载入《${chapter.seriesTitle}》${chapter.label}，共 ${pages.length} 页。`);
  } catch (error) {
    showError(error);
  }
}
async function archiveCurrentProject() {
  if (!project.pages.length) return showError("先导入并翻译漫画，再存入漫画柜。");
  const hasTranslation = project.pages.some(
    (page) => page.translation?.trim() || translationBlocks(page).some((block) => block.translation?.trim()),
  );
  if (!hasTranslation) return showError("这一章还没有译文，翻译完成后再存入漫画柜。");
  const button = $("#archive-comic");
  if (button.disabled) return;
  button.disabled = true;
  try {
    const { projectId, title, pages } = project;
    const snapshots = new Map(pages.map((page) => [page, JSON.stringify(page)]));
    const result = await api("/api/library/archive", {
      method: "POST",
      body: JSON.stringify({ title, pages }),
    });
    if (project.projectId === projectId && project.title === title) {
      const archivedIds = new Set(result.archivedPageIds);
      const remaining = project.pages.filter(
        (page) => !archivedIds.has(page.id) || snapshots.get(page) !== JSON.stringify(page),
      );
      if (remaining.length < project.pages.length) {
        stopPlayback();
        project.pages = remaining;
        project.selected = currentPage()?.id || "";
        if (!remaining.length) {
          project.projectId = crypto.randomUUID();
          project.isSample = false;
        }
        refreshProjectUI();
        persistProject();
      }
    }
    toast(
      result.count > 1
        ? `已把 ${result.count} 个章节归入漫画柜。`
        : `已归入《${result.seriesTitle}》· ${result.chapterLabel}。`,
    );
    await loadLibrary(true);
  } catch (error) {
    showError(error);
  } finally {
    button.disabled = false;
  }
}
async function deleteShelfChapter(seriesId, chapterId) {
  const series = libraryData.series.find((item) => item.id === seriesId);
  const chapter = series?.chapters.find((item) => item.id === chapterId);
  const confirmed = await askConfirm({
    title: "删除这个章节？",
    message: `「${series?.title || "作品"} · ${chapter?.label || "章节"}」会从漫画柜移除，已导出的图片文件仍保留在本地。`,
    okText: "删除章节",
  });
  if (!confirmed) return;
  try {
    await api(
      `/api/library/${encodeURIComponent(seriesId)}/chapters/${encodeURIComponent(chapterId)}`,
      { method: "DELETE" },
    );
    await loadLibrary(true);
    if (!libraryData.series.some((item) => item.id === seriesId)) closeLibraryDetail();
    toast("已从漫画柜删除该章节。");
  } catch (error) {
    showError(error);
  }
}
async function deleteShelfSeries(seriesId) {
  const series = libraryData.series.find((item) => item.id === seriesId);
  if (!series) return;
  const confirmed = await askConfirm({
    title: "删除这部作品？",
    message: `《${series.title}》及其 ${series.chapterCount} 个章节会从漫画柜移除，已导出的图片文件仍保留在本地。`,
    okText: "删除作品",
  });
  if (!confirmed) return;
  try {
    await api(`/api/library/${encodeURIComponent(seriesId)}`, { method: "DELETE" });
    closeLibraryDetail();
    await loadLibrary(true);
    toast("已从漫画柜删除这部作品。");
  } catch (error) {
    showError(error);
  }
}
function openRenameDialog() {
  const series = libraryData.series.find((item) => item.id === libraryOpenSeries);
  if (!series) return;
  $("#library-rename-input").value = series.title;
  openDialog($("#library-rename-dialog"));
  setTimeout(() => $("#library-rename-input").select(), 40);
}
async function submitRename(event) {
  event.preventDefault();
  const seriesId = libraryOpenSeries;
  const title = $("#library-rename-input").value.trim();
  if (!seriesId) return;
  if (!title) return showError("作品名称不能为空。");
  const submit = $("#library-rename-form button[type=submit]");
  submit.disabled = true;
  try {
    const result = await api(`/api/library/${encodeURIComponent(seriesId)}`, {
      method: "PATCH",
      body: JSON.stringify({ title }),
    });
    closeDialog($("#library-rename-dialog"));
    libraryOpenSeries = result.id;
    await loadLibrary(true);
    toast(result.merged ? "名称重复，已合并到同名作品。" : "作品名称已更新。");
  } catch (error) {
    showError(error);
  } finally {
    submit.disabled = false;
  }
}
let previewOverlayToken = 0;
/** 工作台「中文译文」：和漫画柜阅读器一样，把译文按原文位置覆盖在页面上。 */
async function renderPreviewTranslationOverlay(page) {
  const frame = $("#video-frame");
  const image = $("#preview-image");
  const layer = $("#preview-translation-layer");
  if (!frame || !image || !layer) return;
  const token = (previewOverlayToken += 1);
  const mode = $('#preview-mode .active')?.dataset.mode || "caption";
  if (mode !== "translation" || !page || !image.complete || !image.naturalWidth) {
    layer.replaceChildren();
    return;
  }
  const layout = await translationLayout(page, image);
  if (token !== previewOverlayToken) return;
  // 图片铺满画面容器，按 contain 居中显示；译文层要对齐到图片实际显示的区域。
  const box = image.getBoundingClientRect();
  const frameWidth = box.width;
  const frameHeight = box.height;
  if (!frameWidth || !frameHeight) return;
  const scale = Math.min(frameWidth / image.naturalWidth, frameHeight / image.naturalHeight);
  const width = image.naturalWidth * scale;
  const height = image.naturalHeight * scale;
  layer.style.left = (frameWidth - width) / 2 + "px";
  layer.style.top = (frameHeight - height) / 2 + "px";
  layer.style.width = width + "px";
  layer.style.height = height + "px";
  // 字号与换行按归一化页面计算，显示尺寸只做等比缩放，与漫画柜阅读器完全一致。
  layer.innerHTML = translationOverlayMarkup(
    layout,
    width,
    height,
    page.translation || "这一页还没有译文。",
  );
}
function updatePreview() {
  const page = currentPage();
  const frame = $("#video-frame");
  const mode = $('#preview-mode .active')?.dataset.mode || "caption";
  frame.classList.toggle("original", mode !== "caption");
  frame.classList.toggle("translated", mode === "translation");
  frame.classList.toggle("hide-captions", !project.subtitles);
  frame.style.aspectRatio = (project.ratio || "9:16").replace(":", " / ");
  $("#stage-aspect").textContent =
    (project.ratio || "9:16") + " · " + (project.resolution || 720) + "P";
  $(".frame-story").textContent = project.title || "未命名故事";
  $(".frame-chapter").textContent = project.isSample
    ? "示例解说"
    : "第 " +
      (project.pages.findIndex((item) => item.id === project.selected) + 1) +
      " 页";
  $("#script-editor").disabled = !page;
  $("#frame-duration").disabled = !page;
  if (!page) {
    $("#script-editor").value = "";
    $("#frame-subtitle").textContent = "";
    $("#play-time").innerHTML = "00:00 <span>/ 00:00</span>";
    $("#script-characters").textContent = "0 字";
    void renderPreviewTranslationOverlay(null);
    return;
  }
  const image = $("#preview-image");
  const imageUrl = safeUrl(page.url);
  if (image.dataset.url !== imageUrl) {
    image.dataset.url = imageUrl;
    // 换页后先清掉旧译文，等新画面加载完成再按新画面排版。
    previewOverlayToken += 1;
    $("#preview-translation-layer").replaceChildren();
  }
  image.src = imageUrl;
  image.alt = page.name || "当前漫画分镜";
  $("#frame-subtitle").textContent = page.narration || page.translation || "";
  $("#script-editor").value = page[project.activeScript] || "";
  $("#script-editor").placeholder =
    project.activeScript === "narration"
      ? "输入这一个分镜的解说文案…"
      : project.activeScript === "translation"
        ? "识别并翻译后，中文译文会显示在这里…"
        : "识别后，原文会显示在这里…";
  $("#script-characters").textContent =
    [...(page[project.activeScript] || "")].length + " 字";
  $("#frame-duration").value = page.duration || 6;
  const index = Math.max(
    0,
    project.pages.findIndex((item) => item.id === page.id),
  );
  const before = project.pages
    .slice(0, index)
    .reduce((sum, item) => sum + pageDuration(item), 0);
  $("#play-time").innerHTML =
    formatTime(before) + " <span>/ " + formatTime(durationTotal()) + "</span>";
  $("#page-list")
    .querySelectorAll(".page-card")
    .forEach((card) => {
      card.classList.toggle("active", card.dataset.pageId === page.id);
      card.setAttribute(
        "aria-current",
        String(card.dataset.pageId === page.id),
      );
    });
  void renderPreviewTranslationOverlay(page);
}
function refreshProjectUI() {
  $("#project-title").value = project.title || "未命名故事";
  $("#sample-badge").hidden = !project.isSample;
  $("#target-language").value = project.language || "zh-CN";
  $("#narration-tone").value = project.tone || "story";
  $("#translation-model").value = project.translationModel;
  $("#voice-select").value = project.voice;
  $("#voice-speed").value = project.speed || 1;
  $("#voice-speed-value").textContent =
    Number(project.speed || 1).toFixed(1) + "×";
  $("#video-ratio").value = project.ratio || "9:16";
  $("#resolution").value = String(project.resolution || 720);
  $("#video-subtitles").checked = project.subtitles !== false;
  $("#video-motion").checked = project.motion !== false;
  $$("#script-tabs button").forEach((button) =>
    button.classList.toggle(
      "active",
      button.dataset.script === project.activeScript,
    ),
  );
  renderPageList();
}
function productionSettings() {
  return {
    title: project.title,
    language: project.language || "zh-CN",
    tone: project.tone || "story",
    voice: project.voice,
    speed: Number(project.speed) || 1,
    ratio: project.ratio || "9:16",
    resolution: Number(project.resolution) || 720,
    subtitles: project.subtitles !== false,
    motion: project.motion !== false,
  };
}
function importPages(pages) {
  if (!Array.isArray(pages) || !pages.length)
    throw new Error("没有获取到可导入的漫画图片。");
  const openedFromTranslation = !$("#view-translation").hidden;
  if (project.isSample) project.pages = [];
  project.pages.push(...pages);
  project.selected = pages[0].id;
  project.isSample = false;
  if (!project.title || project.title === initialProject.title)
    project.title = "我的漫画故事";
  stopPlayback();
  refreshProjectUI();
  persistProject();
  switchView(openedFromTranslation ? "translation" : "workspace");
  toast("已导入 " + pages.length + " 页漫画，可以开始制作。");
}
async function handleFiles(fileList) {
  if (importBusy) return showError("已有漫画正在导入，请稍候完成后再添加。 ");
  const files = [...fileList].filter(
    (file) =>
      /^image\/(jpeg|png|webp|gif|avif)$/.test(file.type) ||
      /\.(jpe?g|png|webp|gif|avif)$/i.test(file.name),
  );
  if (!files.length)
    return showError("请选择 JPG、PNG、WebP、GIF 或 AVIF 漫画图片。");
  if (files.length > 80) return showError("单次最多导入 80 个文件。");
  importBusy = true;
  const form = new FormData();
  files.forEach((file) => form.append("files", file));
  const triggers = ["#import-trigger", "#add-pages", "#translation-import", "#translation-add-page", "#translation-empty-import"]
    .map((selector) => $(selector))
    .filter(Boolean);
  triggers.forEach((button) => {
    button.disabled = true;
  });
  const totalBytes = files.reduce((sum, file) => sum + file.size, 0);
  updateImportProgress(`准备上传 ${files.length} 张图片…`, 0);
  try {
    const result = await new Promise((resolve, reject) => {
      const request = new XMLHttpRequest();
      request.open("POST", "/api/import");
      request.upload.addEventListener("progress", (event) => {
        const uploaded = (event.loaded / (1024 * 1024)).toFixed(1);
        const total = (totalBytes / (1024 * 1024)).toFixed(1);
        const percent = event.lengthComputable ? Math.min(92, event.loaded / event.total * 92) : null;
        updateImportProgress(`正在上传图片 ${uploaded} / ${total} MB`, percent);
      });
      request.upload.addEventListener("load", () => {
        updateImportProgress("图片上传完成，正在整理页面…", null);
      });
      request.addEventListener("load", () => {
        let payload = {};
        try {
          payload = JSON.parse(request.responseText || "{}");
        } catch {
          reject(new Error("导入服务返回了无效结果，请重试。"));
          return;
        }
        if (request.status < 200 || request.status >= 300)
          reject(new Error(payload.error || payload.message || `导入失败（${request.status}）`));
        else resolve(payload);
      });
      request.addEventListener("error", () => reject(new Error("无法连接本地服务，请启动漫序服务后刷新页面。")));
      request.addEventListener("abort", () => reject(new Error("漫画导入已取消。")));
      request.send(form);
    });
    importPages(result.pages);
    finishImportProgress(`已导入 ${result.pages.length} 张漫画页面。`);
  } catch (error) {
    finishImportProgress(error.message, true);
    showError(error);
  } finally {
    triggers.forEach((button) => {
      button.disabled = false;
    });
    importBusy = false;
  }
}

function renderSearchResults(results, query, warnings = []) {
  searchResults = Array.isArray(results) ? results : [];
  currentSearchQuery = query || "";
  if (!query) dailyWarnings = warnings;
  const genreSelect = $("#daily-genre");
  const availableGenres = [...new Set(searchResults.flatMap((manga) => manga.genres || []))].sort((a, b) => a.localeCompare(b, "zh-CN"));
  if (!query) {
    const selectedGenre = genreSelect.value;
    genreSelect.replaceChildren(new Option("全部题材", ""));
    availableGenres.forEach((genre) => genreSelect.add(new Option(genre, genre)));
    if (availableGenres.includes(selectedGenre)) genreSelect.value = selectedGenre;
  }
  genreSelect.disabled = Boolean(query);
  const visibleResults = !query && genreSelect.value
    ? searchResults.filter((manga) => (manga.genres || []).includes(genreSelect.value))
    : searchResults;
  if (!visibleResults.length) {
    const emptyMessage = query
      ? `没有找到「${escapeHTML(query)}」，可以换个名称搜索或导入本地漫画。`
      : genreSelect.value && searchResults.length
        ? `今日更新中没有「${escapeHTML(genreSelect.value)}」题材的漫画，可以选择其他题材。`
        : warnings.length
        ? `更新源暂时不可用：${escapeHTML(warnings.join("，"))}。可以稍后刷新，或搜索作品和导入本地漫画。`
        : "今天暂时没有符合条件的漫画更新，可以搜索作品或导入本地漫画。";
    $("#search-results").innerHTML =
      '<div class="search-empty"><span>' +
      icon("search") +
      '</span><h3>' + (warnings.length && !query && !searchResults.length ? "暂时无法显示每日更新" : "没有找到漫画") + '</h3><p>' + emptyMessage + '</p>' +
      (!query ? '<button class="text-button" data-action="retry-daily">重新加载每日更新' + icon("arrow-right") + '</button>' : '') +
      '<button class="text-button" data-action="import">导入本地漫画' +
      icon("arrow-up-right") +
      "</button></div>";
    return;
  }
  $("#search-results").innerHTML = visibleResults
    .map(
      (manga, index) =>
        '<button class="manga-card" data-index="' +
        searchResults.indexOf(manga) +
        '" type="button"><div class="manga-cover">' +
        (manga.coverUrl
          ? '<img src="' +
            escapeHTML(safeUrl(manga.coverUrl)) +
            '" alt="' +
            escapeHTML(manga.title) +
            '" loading="lazy">'
          : '<div class="manga-cover-placeholder">' +
            icon("image") +
            '<span>封面暂缺</span></div>') +
        '<span class="cover-language">' +
        escapeHTML(manga.official ? "日文原版 · 官方" : manga.chapterLanguage ? "章节语言 · " + manga.chapterLanguage : manga.language || $("#search-language").value) +
        '</span><span class="cover-arrow">' +
        icon("arrow-right") +
        '</span></div><h3 title="' +
        escapeHTML(manga.title) +
        '">' +
        escapeHTML(manga.title || "无标题作品") +
        "</h3>" + (manga.originalTitle && manga.originalTitle !== manga.title ? '<span class="manga-original-title">' + escapeHTML(manga.originalTitle) + '</span>' : '') + "<p>" +
        escapeHTML(
          (manga.chapterTitle ? `${manga.source} · ${manga.chapterTitle}${manga.official ? " · 官方阅读" : " · 可导入"}` : manga.description || "查看这部漫画的可用章节。").slice(0, 150),
        ) +
        "</p></button>",
    )
    .join("");
}
async function loadDailyManga() {
  const request = ++dailyRequest;
  const language = $("#search-language").value;
  currentSearchQuery = "loading-daily";
  searchResults = [];
  dailyWarnings = [];
  $("#daily-genre").disabled = true;
  $("#search-results").innerHTML = '<div class="loading-state"><span class="spinner"></span>正在获取今日更新…</div>';
  $("#search-summary").innerHTML = "<span>DAILY MANGA</span><span>正在获取今日更新</span>";
  try {
    const data = await api("/api/daily-manga?language=" + encodeURIComponent(language));
    if (request !== dailyRequest) return;
    dailyLoadedDate = data.date || "";
    const warnings = Array.isArray(data.warnings) ? data.warnings : [];
    const results = Array.isArray(data.results) ? data.results : [];
    renderSearchResults(results, "", warnings);
    $("#search-summary").innerHTML = `<span>DAILY MANGA</span><span>${escapeHTML(data.date || shanghaiDate())}（北京时间） · ${results.length} 条 · 显示 ${$$(".manga-card", $("#search-results")).length} 条${warnings.length ? " · " + escapeHTML(warnings.join("，")) : ""}</span>`;
  } catch (error) {
    if (request !== dailyRequest) return;
    dailyLoadedDate = "";
    currentSearchQuery = "";
    dailyWarnings = [error.message];
    $("#daily-genre").disabled = false;
    $("#search-results").innerHTML = '<div class="error-state"><p>' + escapeHTML(error.message) + '</p><button class="button secondary" data-action="retry-daily">重新加载</button></div>';
    $("#search-summary").innerHTML = "<span>DAILY MANGA</span><span>今日更新加载失败</span>";
  }
}
async function searchManga(event) {
  event?.preventDefault();
  const query = $("#search-query").value.trim();
  if (!query) return loadDailyManga();
  dailyLoadedDate = "";
  currentSearchQuery = query;
  $("#daily-genre").disabled = true;
  const request = ++dailyRequest;
  const button = $('#search-form button[type="submit"]');
  button.disabled = true;
  button.innerHTML = '<span class="spinner"></span>正在搜索';
  $("#search-results").innerHTML =
    '<div class="loading-state"><span class="spinner"></span>正在 MangaDex 中寻找故事…</div>';
  $("#search-summary").innerHTML =
    "<span>MANGADEX LIBRARY</span><span>正在搜索「" +
    escapeHTML(query) +
    "」</span>";
  try {
    const language = $("#search-language").value;
    const data = await api("/api/search", {
      method: "POST",
      body: JSON.stringify({ query, language }),
    });
    if (request !== dailyRequest) return;
    renderSearchResults(data.results, query);
    $("#search-summary").innerHTML =
      "<span>MANGADEX LIBRARY</span><span>「" +
      escapeHTML(query) +
      "」 · " +
      (data.results?.length || 0) +
      " 部作品</span>";
  } catch (error) {
    if (request !== dailyRequest) return;
    $("#search-results").innerHTML =
      '<div class="error-state"><p>' +
      escapeHTML(error.message) +
      '</p><p class="search-suggestion">检查本地服务的网络连接，然后重试。</p><button class="button secondary" data-action="retry-search">' +
      icon("search") +
      "重新搜索</button></div>";
    $("#search-summary").innerHTML =
      "<span>MANGADEX LIBRARY</span><span>连接搜索服务失败</span>";
  } finally {
    button.disabled = false;
    button.innerHTML = "搜索漫画" + icon("arrow-right");
  }
}
/** 同步章节多选状态与底部工具条。 */
function updateChapterSelection() {
  const boxes = $$("#chapter-list .chapter-check");
  const checked = boxes.filter((box) => box.checked);
  const pages = checked.reduce(
    (sum, box) => sum + (Number(box.dataset.chapterPages) || 0),
    0,
  );
  $("#chapter-selection").hidden = boxes.length === 0;
  $("#chapter-selection-count").textContent = checked.length
    ? `已选 ${checked.length} 章${pages ? ` · 约 ${pages} 页` : ""}`
    : `共 ${boxes.length} 章，可勾选任意多章一次导入`;
  $("#chapter-select-all").textContent =
    boxes.length && checked.length === boxes.length ? "取消全选" : "全选";
  $("#chapter-import-selected").disabled = !checked.length || importBusy;
}
/** 导入完成后统一落到漫画柜，由用户在柜里挑选要翻译的章节。 */
async function openImportedShelf(shelf, pages = []) {
  if (!shelf) {
    // 旧版服务不返回归档结果：退回旧行为，避免导入结果没有落点。
    if (pages.length) importPages(pages);
    toast("本地服务是旧版本，已按旧方式导入工作台；重启 start.bat 后才支持先存漫画柜。", "error");
    return;
  }
  await loadLibrary(true);
  switchView("library");
  if (shelf.seriesId) {
    librarySelected = new Set();
    openLibrarySeries(shelf.seriesId);
  }
}
/** 批量导入所选章节：页面先按作品存入漫画柜。 */
async function importSelectedChapters() {
  const selected = $$("#chapter-list .chapter-check:checked").map((box) => ({
    id: box.dataset.chapterId,
    title: box.dataset.chapterTitle || "",
    seriesTitle: currentChapterManga?.title || "",
  }));
  if (!selected.length) return toast("请先勾选要导入的章节。");
  if (importBusy) return showError("已有漫画正在导入，请稍候完成后再添加。 ");
  importBusy = true;
  const button = $("#chapter-import-selected");
  button.disabled = true;
  button.textContent = "正在导入…";
  const progressId = crypto.randomUUID();
  updateImportProgress(`正在读取 ${selected.length} 个章节…`, null);
  const stopMonitoring = monitorRemoteImport(progressId);
  try {
    const data = await api("/api/import/chapters", {
      method: "POST",
      body: JSON.stringify({ chapters: selected, progressId }),
    });
    const shelf = data.shelf;
    const skipped = Number(shelf?.skippedCount) || 0;
    closeDialog($("#chapters-dialog"));
    finishImportProgress(
      shelf
        ? `已把 ${data.chapters || selected.length} 个章节存进漫画柜，共 ${data.pages.length} 页。`
        : `已导入 ${data.chapters || selected.length} 个章节，共 ${data.pages.length} 页。`,
    );
    await openImportedShelf(shelf, data.pages);
    if (shelf)
      toast(
        skipped
          ? `已存入漫画柜，其中 ${skipped} 章已有译文，未重复下载。可在漫画柜勾选章节开始翻译。`
          : "已存入漫画柜，勾选章节即可开始翻译。",
      );
  } catch (error) {
    finishImportProgress(error.message, true);
    showError(error);
  } finally {
    stopMonitoring();
    importBusy = false;
    button.textContent = "导入到漫画柜";
    updateChapterSelection();
  }
}
async function chooseManga(manga) {
  currentChapterManga = manga || null;
  $("#chapters-title").textContent = manga.title || "选择漫画章节";
  $("#chapter-list").innerHTML =
    '<div class="loading-state"><span class="spinner"></span>正在查找可用章节…</div>';
  openDialog($("#chapters-dialog"));
  const labels = {
    ja: "日语原版",
    ko: "韩语原版",
    en: "英语",
    zh: "中文",
    "zh-hk": "繁体中文",
    "zh-tw": "繁体中文",
  };
  const languages = [
    ...new Set([
      manga.language || $("#search-language").value,
      ...(manga.availableLanguages || []),
    ]),
  ];
  const controls = document.createElement("div");
  controls.className = "chapter-controls";
  const select = document.createElement("select");
  select.setAttribute("aria-label", "章节语言");
  languages.forEach((language) =>
    select.add(new Option(labels[language] || language, language)),
  );
  if (manga.chapterLanguage && languages.includes(manga.chapterLanguage)) select.value = manga.chapterLanguage;
  controls.append(select);
  if (manga.rawUrl) {
    const link = document.createElement("a");
    link.href = safeUrl(manga.rawUrl);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "button secondary";
    link.textContent = "原版来源 ↗";
    controls.append(link);
  }
  const rows = document.createElement("div");
  const latest = document.createElement("label");
  latest.className = "chapter-row selectable";
  if (manga.chapterId) {
    const latestTitle = manga.chapterTitle || "今日更新";
    latest.innerHTML = `<input type="checkbox" class="chapter-check" data-chapter-id="${escapeHTML(manga.chapterId)}" data-chapter-title="${escapeHTML(latestTitle)}" data-chapter-pages="${Number(manga.pages) || 0}"><div><h3>${escapeHTML(latestTitle)}</h3><p>今日更新 · ${escapeHTML(manga.chapterLanguage || "")} · ${Number(manga.pages) || "?"} 页</p></div>`;
  }
  $("#chapter-list").replaceChildren(controls, latest, rows);
  updateChapterSelection();
  let chapterRequest = 0;
  async function loadChapters(allowFallback = false) {
    const request = ++chapterRequest;
    const requestedLanguage = select.value;
    rows.innerHTML =
      '<div class="loading-state"><span class="spinner"></span>正在查找章节…</div>';
    try {
      let data = await api(
        "/api/manga/" +
          encodeURIComponent(manga.id) +
          "/chapters?language=" +
          encodeURIComponent(requestedLanguage),
      );
      let chapters = data.chapters || [];
      let notice = "";
      if (request !== chapterRequest) return;
      if (allowFallback && !chapters.length && requestedLanguage !== "en" && languages.includes("en")) {
        data = await api(
          "/api/manga/" + encodeURIComponent(manga.id) + "/chapters?language=en",
        );
        if (request !== chapterRequest) return;
        chapters = data.chapters || [];
        if (chapters.length) {
          select.value = "en";
          notice = `<p class="chapter-empty">${escapeHTML(labels[requestedLanguage] || requestedLanguage)}暂无章节，当前显示英语翻译版。</p>`;
        }
      }
      if (!chapters.length) {
        rows.innerHTML =
          '<p class="chapter-empty">MangaDex 尚未收录该语言的章节。可选择其他章节语言、访问原版来源，或导入本地原图。</p>';
        return;
      }
      rows.innerHTML = notice + chapters
        .map((chapter, index) => {
          const title =
            chapter.title ||
            (chapter.chapter
              ? "第 " + chapter.chapter + " 话"
              : "章节 " + (index + 1));
          return (
            '<label class="chapter-row selectable"><input type="checkbox" class="chapter-check" data-chapter-id="' +
            escapeHTML(chapter.id) +
            '" data-chapter-title="' +
            escapeHTML(title) +
            '" data-chapter-pages="' +
            (Number(chapter.pages) || 0) +
            '"><div><h3>' +
            escapeHTML(title) +
            "</h3><p>" +
            escapeHTML(chapter.language || $("#search-language").value) +
            " · " +
            (chapter.pages || "?") +
            " 页</p></div></label>"
          );
        })
        .join("");
      updateChapterSelection();
    } catch (error) {
      if (request !== chapterRequest) return;
      rows.innerHTML =
        '<p class="chapter-empty">' + escapeHTML(error.message) + "</p>";
      updateChapterSelection();
    }
  }
  select.addEventListener("change", () => loadChapters());
  await loadChapters(true);
}
function updateEngineStatus() {
  // 本机模型需在看板上单独启动；已安装但未运行时给出明确提示。
  const localIdle =
    apiSettings.visionProvider === "local" &&
    apiStatus.localVisionInstalled === true &&
    apiStatus.localVisionRunning === false;
  const ready = apiStatus.visionConfigured && apiStatus.ffmpeg && !localIdle;
  $("#engine-dot").style.background = ready
    ? "#91ac6c"
    : apiStatus.ffmpeg
      ? "#d4bd71"
      : "#d39165";
  $("#engine-status").textContent = !apiStatus.ffmpeg
    ? "视频引擎未就绪"
    : localIdle
      ? "本机模型未启动 · 可在设置中启动"
      : apiStatus.visionConfigured
        ? "AI 制作引擎已连接"
        : "视频引擎就绪 · 待配置视觉模型";
  $("#voice-engine-tag").textContent = "在线配音";
}
function translationModelAvailable(provider) {
  if (provider && apiStatus.localVisionInstalled === undefined) return false;
  if (provider === "local") return apiStatus.localVisionInstalled;
  if (provider === "cloud") return apiStatus.configured && Boolean(apiSettings.visionModel?.trim());
  return apiStatus.visionConfigured;
}
function updateTranslationModels() {
  const select = $("#translation-model");
  select.disabled = apiStatus.localVisionInstalled === undefined;
  if (select.disabled) return;
  const local = select.querySelector('option[value="local"]');
  const cloud = select.querySelector('option[value="cloud"]');
  const localName = "本机 Qwen3-VL 4B";
  const cloudName = apiSettings.visionModel?.trim() || "自定义视觉 API";
  local.disabled = !translationModelAvailable("local");
  cloud.disabled = !translationModelAvailable("cloud");
  local.textContent = local.disabled ? `${localName}（未安装）` : localName;
  cloud.textContent = cloud.disabled ? "自定义视觉 API（待配置）" : `${cloudName}（自定义 API）`;
  const defaultName = apiSettings.visionProvider === "local" ? localName : cloudName;
  select.querySelector('option[value=""]').textContent = `跟随设置 · ${defaultName}`;
  select.value = project.translationModel;
}
async function checkStatus() {
  try {
    const [status, settings] = await Promise.all([
      api("/api/status"),
      api("/api/settings"),
    ]);
    apiStatus = { ...apiStatus, ...status };
    apiSettings = {
      ...apiSettings,
      ...settings,
      apiKey: settings.apiKey || "",
    };
    updateEngineStatus();
    updateTranslationModels();
    // 旧版服务（未重启）不返回 shelfImport：提前说明，避免导入后漫画柜为空。
    if (!status.shelfImport && !shelfImportWarned) {
      shelfImportWarned = true;
      toast("本地服务是旧版本：导入的章节不会进入漫画柜。请重启 start.bat 后刷新页面。", "error");
    }
  } catch {
    $("#engine-dot").style.background = "#d39b64";
    $("#engine-status").textContent = "本地服务未连接";
    $("#voice-engine-tag").textContent = "服务未连接";
  }
}
function populateSettingsDialog() {
  $("#vision-provider").value = apiSettings.visionProvider || "cloud";
  $("#api-base").value = apiSettings.baseUrl || "https://api.openai.com/v1";
  $("#api-key").value = "";
  $("#api-key").placeholder = apiSettings.apiKey
    ? "已保存密钥，留空以保留"
    : "输入 API Key";
  $("#vision-model").value = apiSettings.visionModel || "gpt-4.1-mini";
  $("#tts-model").value = apiSettings.ttsModel || "gpt-4o-mini-tts";
  $("#custom-voice").value = apiSettings.voice || "";
  $("#settings-engine-status").textContent = apiStatus.visionConfigured
    ? "视觉模型已配置" + (apiStatus.ffmpeg ? " · FFmpeg 视频合成就绪" : "")
    : apiStatus.ffmpeg
      ? "FFmpeg 已就绪。可使用示例解说和在线音色导出视频。"
      : "视觉识别需要 AI API Key，视频合成需要 FFmpeg。";
  $("#settings-error").hidden = true;
  const runtimeState = !apiStatus.localVisionInstalled
    ? "missing"
    : apiStatus.localVisionRunning
      ? "running"
      : "idle";
  renderVisionRuntime(runtimeState);
  void refreshVisionRuntime();
}
/** 渲染本机模型服务状态与按钮可用性。 */
function renderVisionRuntime(state, detail) {
  const box = $("#vision-runtime");
  const start = $("#vision-start");
  const stop = $("#vision-stop");
  const installed = apiStatus.localVisionInstalled === true;
  const busy = state === "starting" || state === "stopping";
  box.dataset.state = state;
  start.disabled = busy || !installed || state === "running";
  stop.disabled = busy || !installed || state !== "running";
  const labels = {
    running: "运行中",
    idle: "未启动",
    starting: "启动中…",
    stopping: "停止中…",
    error: "状态未知",
    missing: "未安装",
  };
  $("#vision-runtime-state").textContent =
    detail || labels[state] || labels.idle;
}
/** 向服务端查询本机模型的实际运行状态。 */
async function refreshVisionRuntime() {
  try {
    const state = await api("/api/vision");
    apiStatus = {
      ...apiStatus,
      localVisionInstalled: state.installed,
      localVisionRunning: state.running,
    };
    renderVisionRuntime(
      state.installed ? (state.running ? "running" : "idle") : "missing",
    );
    updateEngineStatus();
  } catch {
    renderVisionRuntime("error", "无法读取模型状态");
  }
}
/** 启动或停止本机模型；操作期间按钮置灰并显示过渡状态。 */
async function runVisionAction(action) {
  renderVisionRuntime(action === "start" ? "starting" : "stopping");
  try {
    const state = await api(`/api/vision/${action}`, { method: "POST" });
    apiStatus = {
      ...apiStatus,
      localVisionInstalled: state.installed,
      localVisionRunning: state.running,
    };
    renderVisionRuntime(
      state.installed ? (state.running ? "running" : "idle") : "missing",
    );
    updateEngineStatus();
    updateTranslationModels();
    if (action === "start" && !state.running)
      return toast("模型未成功启动，请查看服务端日志。", "error");
    toast(action === "start" ? "本机视觉模型已启动。" : "本机视觉模型已停止。");
  } catch (error) {
    toast(error.message, "error");
    await refreshVisionRuntime();
  }
}
function jobTypeName(type) {
  return (
    {
      pipeline: "一键生成视频",
      translate: "漫画翻译",
      voice: "生成配音",
      render: "合成视频",
    }[type] || "制作任务"
  );
}
function isRunning(job) {
  return ["running", "queued"].includes(job.status);
}
function updateJobBadge() {
  const count = activeJobs.filter(isRunning).length;
  $("#queue-count").hidden = count === 0;
  $("#queue-count").textContent = count;
}
function jobCardMarkup(job) {
  const complete = job.status === "completed";
  const failed = job.status === "failed";
  const status =
    {
      completed: "已完成",
      failed: "制作失败",
      cancelled: "已取消",
      queued: "排队中",
      running: "制作中",
    }[job.status] || "等待中";
  const percent = Math.max(0, Math.min(100, Number(job.progress) || 0));
  const result = job.result || {};
  const typeName =
    job.type === "translate" && job.singlePage
      ? "单页翻译"
      : jobTypeName(job.type);
  const batchLabel =
    Number(job.batchTotal) > 1
      ? ` · 第 ${Number(job.batchIndex) || 1} / ${Number(job.batchTotal)} 批`
      : "";
  const date = new Date(job.createdAt || Date.now()).toLocaleString("zh-CN", {
    hour: "2-digit",
    minute: "2-digit",
    month: "2-digit",
    day: "2-digit",
  });
  let html =
    '<article class="job-card' +
    (failed ? " failed" : "") +
    '" data-job-id="' +
    escapeHTML(job.id) +
    '"><div class="job-card-top"><div class="job-type-icon">' +
    icon(complete ? "checkcircle" : failed ? "xcircle" : "film") +
    '</div><div class="job-card-heading"><h3 class="job-title">' +
    escapeHTML(job.title || jobTypeName(job.type)) +
    '</h3><p class="job-meta">' +
    escapeHTML(typeName) +
    escapeHTML(batchLabel) +
    " · " +
    escapeHTML(date) +
    '</p></div><div class="job-card-actions"><span class="job-status">' +
    status +
    '</span><button type="button" class="icon-button small job-delete" data-action="delete-job" title="删除任务" aria-label="删除任务">' +
    icon("trash") +
    "</button></div></div>" +
    '<div class="task-progress"><span style="width:' +
    percent +
    '%"></span></div><div class="job-message"><span>' +
    escapeHTML(
      job.message || (complete ? "任务已完成。" : "等待制作状态更新…"),
    ) +
    "</span>";
  if (isRunning(job))
    html +=
      '<button class="text-button" data-action="cancel-job">' +
      icon("x") +
      "取消</button>";
  html += "</div>";
  if (failed)
    html +=
      '<p class="job-error">' +
      escapeHTML(job.error || "调整设置后，可以再次开始制作。") +
      '</p><button class="text-button" data-action="retry-job">重新开始' +
      icon("arrow-right") +
      "</button>";
  if (complete && result.url)
    html +=
      '<div class="job-result"><span>MP4 视频 · ' +
      escapeHTML(result.filename || "") +
      (result.duration ? " · " + Math.round(result.duration) + " 秒" : "") +
      '</span><a href="' +
      escapeHTML(safeUrl(result.url)) +
      '" download="' +
      escapeHTML(result.filename || "mansu-video.mp4") +
      '" class="button secondary">' +
      icon("download") +
      "下载视频</a></div>";
  else if (complete)
    html +=
      '<div class="job-result"><span>处理结果已应用到工作台分镜。</span><button class="button secondary" data-action="view-workspace">' +
      icon("arrow-right") +
      "查看工作台</button></div>";
  return html + "</article>";
}
function renderJobs() {
  const finished = activeJobs.filter((job) => !isRunning(job)).length;
  const toolbar = $("#jobs-toolbar");
  if (toolbar) {
    toolbar.hidden = !activeJobs.length;
    $("#jobs-toolbar-count").textContent = `${activeJobs.length} 个任务 · ${finished} 个已结束`;
    $("#jobs-clear-finished").hidden = finished === 0;
  }
  if (!activeJobs.length) {
    $("#jobs-list").innerHTML =
      '<div class="search-empty"><span>' +
      icon("layers") +
      '</span><h3>等待下一段故事</h3><p>开始翻译、配音或一键生成视频，任务会出现在这里。</p><button class="button primary" data-action="view-workspace">返回工作台</button></div>';
    updateJobBadge();
    return;
  }
  $("#jobs-list").innerHTML = [...activeJobs]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .map(jobCardMarkup)
    .join("");
  updateJobBadge();
}
/** 从队列中移除单个任务，运行中的任务先取消。 */
async function removeJob(id) {
  const job = activeJobs.find((item) => item.id === id);
  if (!job) return;
  const running = isRunning(job);
  const label = `${jobTypeName(job.type)} · ${job.title || "未命名任务"}`;
  const confirmed = await askConfirm({
    title: "删除这个任务？",
    message: running
      ? `「${label}」正在制作，删除会先取消任务，再从队列中移除。已生成的媒体文件保留在 data/media。`
      : `「${label}」会从任务队列中移除，已导出的视频文件仍保留在 data/media。`,
    okText: running ? "取消并删除" : "删除任务",
  });
  if (!confirmed) return;
  if (running) {
    try {
      await api("/api/jobs/" + encodeURIComponent(job.id) + "/cancel", {
        method: "POST",
        body: "{}",
      });
    } catch {
      // 任务可能已结束或服务已重启，继续移除本地记录。
    }
  }
  try {
    await api("/api/jobs/" + encodeURIComponent(job.id), { method: "DELETE" });
  } catch {
    // 服务端已无此任务时忽略。
  }
  const index = activeJobs.findIndex((item) => item.id === id);
  if (index >= 0) activeJobs.splice(index, 1);
  removeJobProgress(id);
  persistJobs();
  renderJobs();
  updateJobBadge();
  if (job.projectId === project.projectId) renderTranslationView();
  toast("已删除任务。");
}
/** 批量清理已完成、失败和已取消的任务记录。 */
async function clearFinishedJobs() {
  const finished = activeJobs.filter((job) => !isRunning(job));
  if (!finished.length) return toast("没有已结束的任务。");
  const confirmed = await askConfirm({
    title: "清理已结束任务？",
    message: `将移除 ${finished.length} 个已完成、失败或已取消的任务记录，正在制作的任务会保留。已导出的视频文件仍保留在 data/media。`,
    okText: "清理记录",
  });
  if (!confirmed) return;
  const finishedIds = new Set(finished.map((job) => job.id));
  activeJobs = activeJobs.filter((job) => !finishedIds.has(job.id));
  finishedIds.forEach(removeJobProgress);
  persistJobs();
  renderJobs();
  updateJobBadge();
  renderTranslationView();
  toast(`已清理 ${finished.length} 个任务记录。`);
  await Promise.all(
    finished.map((job) =>
      api("/api/jobs/" + encodeURIComponent(job.id), { method: "DELETE" }).catch(() => {}),
    ),
  );
}
function removeJobProgress(id) {
  const progress = jobProgressCards.get(id);
  if (!progress) return;
  clearTimeout(progress.hideTimer);
  progress.card.remove();
  jobProgressCards.delete(id);
}
function updateJobProgress(job) {
  let progress = jobProgressCards.get(job.id);
  if (!progress) {
    const card = $("#job-progress-template").content.firstElementChild.cloneNode(true);
    card.dataset.jobId = job.id;
    const button = card.querySelector("button");
    button.innerHTML = icon("arrow-up-right");
    button.addEventListener("click", () => switchView("jobs"));
    $("#job-progress-list").append(card);
    progress = { card, hideTimer: null };
    jobProgressCards.set(job.id, progress);
  }
  const { card } = progress;
  const running = isRunning(job);
  const status = { completed: "已完成", failed: "失败", cancelled: "已取消" }[job.status] || "";
  const title = jobTypeName(job.type) + status;
  const label = job.title ? `${title} · ${job.title}` : title;
  const percent = job.status === "completed"
    ? 100
    : Math.round(Math.max(0, Math.min(100, Number(job.progress) || 0)));
  const track = card.querySelector(".task-progress");
  card.querySelector(".task-toast-title").textContent = label;
  card.querySelector(".task-toast-value").textContent = `${percent}%`;
  card.querySelector(".task-toast-message").textContent = job.message || "正在准备…";
  card.querySelector(".spinner").hidden = !running;
  track.setAttribute("aria-label", label);
  track.setAttribute("aria-valuenow", String(percent));
  track.firstElementChild.style.width = `${percent}%`;
  if (!running && progress.hideTimer == null) {
    progress.hideTimer = setTimeout(() => removeJobProgress(job.id), 7000);
  }
}
function applyJobOutput(job, pages, translating = false) {
  if (!Array.isArray(pages) || !pages.length) return false;
  if (job.projectId && job.projectId !== project.projectId) return false;
  const outputById = new Map(
    pages.filter((page) => page.id).map((page) => [page.id, page]),
  );
  const snapshotById = new Map(
    (job.inputSnapshot || []).map((page) => [page.id, page]),
  );
  const pipelineTranslation = translating && job.type === "pipeline";
  const clearAudio = pipelineTranslation || (job.settingsSnapshot &&
    ["voice", "speed"].some((key) => job.settingsSnapshot[key] !== project[key]));
  let changed = false;
  project.pages = project.pages.map((page) => {
    const output = outputById.get(page.id);
    if (!output) return page;
    const snapshot = snapshotById.get(page.id);
    if (
      snapshot &&
      ["original", "translation", "narration", "textBlocks", "url", "duration"].some((key) => {
        const current = page[key] || "";
        const previous = snapshot[key] || "";
        return key === "textBlocks"
          ? JSON.stringify(current) !== JSON.stringify(previous)
          : current !== previous;
      })
    )
      return page;
    changed = true;
    if (translating && output.translationError) {
      const failed = { ...page, translationError: output.translationError };
      if (!page.translation && !translationBlocks(page).length && output.translation) {
        // A layout failure can still leave usable whole-page text.
        failed.original = output.original || page.original;
        failed.translation = output.translation;
        if (pipelineTranslation && snapshot) Object.assign(snapshot, failed);
      }
      return failed;
    }
    const merged = {
      ...page,
      ...output,
      audioUrl: clearAudio ? "" : output.audioUrl,
      url: output.url || page.url,
      duration: pipelineTranslation ? page.duration : output.duration || page.duration,
    };
    if (!output.translationError) delete merged.translationError;
    if (translating) merged.translationComplete = true;
    // Final pipeline output compares against the translation already applied to the project.
    if (pipelineTranslation && snapshot) Object.assign(snapshot, structuredClone(merged));
    return merged;
  });
  return changed;
}
function processedTranslationPages(job, pages) {
  if (!Array.isArray(pages)) return 0;
  if (Number.isInteger(job.processedPages)) return job.processedPages;
  if (!["translate", "pipeline"].includes(job.type)) return 0;
  if (job.status === "completed" || ["voice", "render"].includes(job.stage)) return pages.length;
  if (job.stage !== "translate") return 0;
  if (job.message?.startsWith("识别与翻译完成")) return pages.length;
  // A running server from before this update reports the page in its status message.
  const match = job.message?.match(/^正在(翻译|处理)第 (\d+) \/ (\d+) 页…$/);
  if (!match || Number(match[3]) !== pages.length) return 0;
  return Number(match[2]) - (match[1] === "翻译" ? 1 : 0);
}
async function pollJob(id) {
  if (jobPolls.has(id)) return;
  jobPolls.add(id);
  let failures = 0;
  try {
    while (true) {
      const existing = activeJobs.find((job) => job.id === id);
      if (!existing || !isRunning(existing)) break;
      let result;
      try {
        result = await api("/api/jobs/" + encodeURIComponent(id));
        failures = 0;
      } catch (error) {
        if (!activeJobs.includes(existing)) break;
        failures += 1;
        existing.message = "暂时无法查询进度，正在重试。";
        if (failures >= 5) {
          existing.status = "failed";
          existing.message = "无法恢复任务。服务可能已重启，请重新开始。";
          existing.error = error.message;
          persistJobs();
          renderJobs();
          updateJobBadge();
          if (existing.projectId === project.projectId) renderTranslationStatus();
          updateJobProgress(existing);
          break;
        }
        await new Promise((resolve) => setTimeout(resolve, 3000));
        continue;
      }
      if (!activeJobs.includes(existing)) break;
      const { pages, ...status } = result;
      Object.assign(existing, status);
      const canApply = !existing.projectId || existing.projectId === project.projectId;
      const selectedPage = currentPage();
      let pagesChanged = false;
      const processedPages = processedTranslationPages(result, pages);
      const appliedPages = existing.appliedPages || 0;
      if (canApply && processedPages > appliedPages) {
        pagesChanged = applyJobOutput(existing, pages.slice(appliedPages, processedPages), true);
        existing.appliedPages = processedPages;
      }
      if (existing.status === "completed" && existing.type !== "translate") {
        pagesChanged = applyJobOutput(existing, pages) || pagesChanged;
      }
      if (pagesChanged) {
        // Save the page results before saving the job's applied-page count.
        persistProject(true);
        renderPageList(currentPage() !== selectedPage);
      } else if (canApply) {
        renderTranslationStatus();
      }
      persistJobs();
      updateJobBadge();
      renderJobs();
      updateJobProgress(existing);
      if (existing.status === "completed") {
        const shelf = existing.shelf;
        if (shelf) void refreshLibraryQuietly();
        // 分批翻译：上一批完成后自动接续下一批，直到所有页翻译完。
        const remaining = Array.isArray(existing.queue) ? existing.queue : [];
        if (remaining.length) {
          const [next, ...rest] = remaining;
          existing.queue = rest;
          existing.batchIndex = (Number(existing.batchIndex) || 1) + 1;
          persistJobs();
          toast(
            `第 ${existing.batchIndex - 1} / ${existing.batchTotal || existing.batchIndex} 批翻译完成，正在继续下一批…`,
          );
          await startJob("translate", next, {
            queued: true,
            queue: rest,
            batchIndex: existing.batchIndex,
            batchTotal: Number(existing.batchTotal) || existing.batchIndex,
          });
          break;
        }
        toast(
          shelf?.count > 1
            ? `已把 ${shelf.count} 个章节归入漫画柜，可随时回看。`
            : shelf?.seriesTitle
              ? `「${shelf.chapterLabel}」已归入《${shelf.seriesTitle}》，可在漫画柜回看。`
              : existing.result?.url
                ? "视频已完成，可以从任务队列下载。"
                : jobTypeName(existing.type) + "已完成。",
        );
        if (existing.result?.url) switchView("jobs");
        break;
      }
      if (["failed", "cancelled"].includes(existing.status)) {
        if (existing.status === "failed")
          showError(existing.error || existing.message || "任务未能完成。");
        if (existing.queue?.length && existing.projectId === project.projectId)
          showError(`本批未完成，剩余 ${existing.queue.length} 批没有执行，可重新开始翻译。`);
        break;
      }
      await new Promise((resolve) => setTimeout(resolve, 1500));
    }
  } finally {
    jobPolls.delete(id);
  }
}
async function startJob(type, pages = null, options = {}) {
  if (requestBusy && !options.queued) return;
  if (!project.pages.length)
    return showError("先导入漫画图片，或从示例项目开始制作。");
  const selectedPages = pages || includedPages();
  if (!selectedPages.length)
    return showError("请在漫画分镜中选择至少一页用于视频。");
  // 翻译页数超过服务端单任务上限时自动分批，由任务队列依次执行。
  const pendingBatches =
    type === "translate" && !options.queued ? splitTranslationBatches(selectedPages) : [];
  const batchPages = pendingBatches.length > 1 ? pendingBatches[0] : selectedPages;
  const queuedBatches = pendingBatches.length > 1 ? pendingBatches.slice(1) : [];
  const visionProvider = type === "translate" ? project.translationModel : "";
  // 一键生成视频只补译还没有译文的页面；全部已有译文时不需要视觉模型。
  const needsTranslation =
    type === "translate" ||
    (type === "pipeline" && selectedPages.some((page) => !pageHasTranslation(page)));
  if (!options.queued) {
    if (needsTranslation && !translationModelAvailable(visionProvider)) {
      if (visionProvider === "local") return showError("本机视觉模型未安装，请选择可用的翻译模型。");
      populateSettingsDialog();
      openDialog($("#settings-dialog"));
      return showError("请先连接视觉模型，以自动识别、翻译漫画。");
    }
    if (type === "voice" && !project.voice.startsWith("edge-") && !apiStatus.configured) {
      populateSettingsDialog();
      openDialog($("#settings-dialog"));
      return showError("此音色需要服务商 API Key，也可选择预设在线音色。");
    }
    if (["render", "pipeline"].includes(type) && !apiStatus.ffmpeg)
      return showError("视频合成引擎尚未就绪，请检查 FFmpeg 安装。");
    if (
      type === "voice" &&
      selectedPages.some((page) => !page.narration && !page.translation)
    )
      return showError("请先生成或填写解说文案，再制作配音。");
  }
  requestBusy = true;
  const inputSnapshot = structuredClone(batchPages);
  const requestPages = type === "translate"
    ? inputSnapshot.map(({ id, url, imageUrl, name, narration, duration, series, chapter }) => ({
        id,
        url: url || imageUrl,
        name,
        narration,
        duration,
        series,
        chapter,
      }))
    : inputSnapshot;
  const settingsSnapshot = productionSettings();
  if (visionProvider) settingsSnapshot.visionProvider = visionProvider;
  const projectId = project.projectId;
  const title = project.title;
  try {
    const created = await api("/api/jobs", {
      method: "POST",
      body: JSON.stringify({
        type,
        pages: requestPages,
        settings: settingsSnapshot,
      }),
    });
    const item = {
      id: created.id,
      type,
      title,
      projectId,
      singlePage: Boolean(pages && pages.length === 1),
      inputSnapshot,
      settingsSnapshot,
      status: "queued",
      progress: 0,
      message: "任务已加入制作队列。",
      createdAt: new Date().toISOString(),
      queue: options.queue ?? queuedBatches,
      batchTotal: options.batchTotal ?? Math.max(1, pendingBatches.length),
      batchIndex: options.batchIndex ?? 1,
    };
    activeJobs.unshift(item);
    persistJobs();
    updateJobBadge();
    updateJobProgress(item);
    renderJobs();
    pollJob(item.id);
  } catch (error) {
    if (options.queue?.length)
      showError("继续翻译下一批时失败：" + (error.message || "请求未完成"));
    else showError(error);
  } finally {
    requestBusy = false;
  }
}

function stopPlayback() {
  playbackGeneration += 1;
  if (playbackTimer) clearTimeout(playbackTimer);
  if (playbackFrame) cancelAnimationFrame(playbackFrame);
  playbackTimer = null;
  playbackFrame = null;
  if (activeAudio) {
    activeAudio.onended = null;
    activeAudio.onerror = null;
    activeAudio.pause();
    activeAudio = null;
  }
  if (auditionUrl) {
    URL.revokeObjectURL(auditionUrl);
    auditionUrl = "";
  }
  $("#video-frame").classList.remove("playing");
  $("#play-preview").innerHTML = icon("play");
  $("#play-preview").setAttribute("aria-label", "播放预览");
  $("#play-progress-fill").style.width = "0%";
  playIndex = -1;
}
function playPage(index, generation = playbackGeneration) {
  if (generation !== playbackGeneration) return;
  const pages = includedPages();
  if (!pages.length || index >= pages.length) {
    stopPlayback();
    return;
  }
  playIndex = index;
  project.selected = pages[index].id;
  updatePreview();
  const page = pages[index];
  const before = pages
    .slice(0, index)
    .reduce((sum, item) => sum + pageDuration(item), 0);
  const started = performance.now();
  $("#video-frame").classList.toggle("playing", project.motion !== false);
  $("#play-preview").innerHTML = icon("pause");
  $("#play-preview").setAttribute("aria-label", "暂停预览");
  const updateClock = () => {
    if (generation !== playbackGeneration) return;
    const current =
      before +
      Math.min(pageDuration(page), (performance.now() - started) / 1000);
    $("#play-time").innerHTML =
      formatTime(current) +
      " <span>/ " +
      formatTime(pages.reduce((sum, item) => sum + pageDuration(item), 0)) +
      "</span>";
    $("#play-progress-fill").style.width =
      Math.min(100, (current / pages.reduce((sum, item) => sum + pageDuration(item), 0)) * 100) + "%";
    playbackFrame = requestAnimationFrame(updateClock);
  };
  playbackFrame = requestAnimationFrame(updateClock);
  const next = () => {
    if (generation !== playbackGeneration) return;
    cancelAnimationFrame(playbackFrame);
    playbackTimer = setTimeout(() => playPage(index + 1, generation), 250);
  };
  if (muted || !page.audioUrl) {
    playbackTimer = setTimeout(next, pageDuration(page) * 1000);
    return;
  }
  const audio = new Audio(safeUrl(page.audioUrl));
  activeAudio = audio;
  audio.onended = next;
  const onAudioFailure = () => {
    if (generation !== playbackGeneration || activeAudio !== audio) return;
    audio.onended = null;
    audio.onerror = null;
    activeAudio = null;
    showError("配音文件无法播放，请重新生成配音。");
    const remaining = Math.max(0, pageDuration(page) * 1000 - (performance.now() - started));
    playbackTimer = setTimeout(next, remaining);
  };
  audio.onerror = onAudioFailure;
  void audio.play().catch(onAudioFailure);
}
async function auditionVoice(button, text) {
  button.disabled = true;
  stopPlayback();
  const generation = playbackGeneration;
  try {
    const response = await fetch("/api/voice-preview", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ voice: project.voice, speed: project.speed, text }),
    });
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.error || "语音试听失败。");
    }
    const audioBlob = await response.blob();
    if (generation !== playbackGeneration) return;
    auditionUrl = URL.createObjectURL(audioBlob);
    activeAudio = new Audio(auditionUrl);
    activeAudio.addEventListener(
      "ended",
      () => { if (generation === playbackGeneration) stopPlayback(); },
      { once: true },
    );
    await activeAudio.play();
  } catch (error) {
    if (generation === playbackGeneration) {
      stopPlayback();
      showError(error.message || "语音试听失败。");
    }
  } finally {
    button.disabled = false;
  }
}
function downloadFile(name, content, mime) {
  const url = URL.createObjectURL(new Blob([content], { type: mime }));
  const link = Object.assign(document.createElement("a"), {
    href: url,
    download: name,
  });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
function downloadProject() {
  downloadFile(
    (project.title || "mansu-project") + ".json",
    JSON.stringify({ ...project, version: 1 }, null, 2),
    "application/json;charset=utf-8",
  );
}
function subtitleTime(seconds) {
  const ms = Math.round(seconds * 1000);
  return (
    String(Math.floor(ms / 3600000)).padStart(2, "0") +
    ":" +
    String(Math.floor(ms / 60000) % 60).padStart(2, "0") +
    ":" +
    String(Math.floor(ms / 1000) % 60).padStart(2, "0") +
    "," +
    String(ms % 1000).padStart(3, "0")
  );
}
function downloadSrt() {
  if (!includedPages().length) return showError("请选择要导出字幕的漫画页。");
  let time = 0;
  const entries = includedPages()
    .map((page, index) => {
      const start = time;
      time += pageDuration(page);
      return (
        index +
        1 +
        "\n" +
        subtitleTime(start) +
        " --> " +
        subtitleTime(time) +
        "\n" +
        String(page.narration || page.translation || "").trim()
      );
    })
    .join("\n\n");
  downloadFile(
    (project.title || "mansu") + "-subtitles.srt",
    "\uFEFF" + entries,
    "text/plain;charset=utf-8",
  );
}

$("#page-list").addEventListener("click", (event) => {
  const card = event.target.closest(".page-card");
  if (!card) return;
  const action = event.target.closest("[data-action]")?.dataset.action;
  const index = project.pages.findIndex(
    (page) => page.id === card.dataset.pageId,
  );
  stopPlayback();
  if (action === "include") {
    project.pages[index].included = project.pages[index].included === false;
  } else if (action === "delete") {
    project.pages.splice(index, 1);
    if (project.selected === card.dataset.pageId)
      project.selected = project.pages[Math.max(0, index - 1)]?.id || "";
  } else if (action === "up" && index > 0) {
    [project.pages[index - 1], project.pages[index]] = [
      project.pages[index],
      project.pages[index - 1],
    ];
  } else if (action === "down" && index < project.pages.length - 1) {
    [project.pages[index + 1], project.pages[index]] = [
      project.pages[index],
      project.pages[index + 1],
    ];
  } else if (!action) project.selected = card.dataset.pageId;
  refreshProjectUI();
  persistProject();
});
$("#page-list").addEventListener("keydown", (event) => {
  if (
    ["Enter", " "].includes(event.key) &&
    event.target.matches(".page-card")
  ) {
    event.preventDefault();
    stopPlayback();
    project.selected = event.target.dataset.pageId;
    refreshProjectUI();
    persistProject();
  }
});
let draggedPageId = "";
$("#page-list").addEventListener("dragstart", (event) => {
  const card = event.target.closest(".page-card");
  if (card) {
    draggedPageId = card.dataset.pageId;
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", draggedPageId);
  }
});
$("#page-list").addEventListener("dragend", () => {
  draggedPageId = "";
});
$("#page-list").addEventListener("dragover", (event) => {
  if (draggedPageId && event.target.closest(".page-card"))
    event.preventDefault();
});
$("#page-list").addEventListener("drop", (event) => {
  const target = event.target.closest(".page-card");
  if (!target || !draggedPageId || draggedPageId === target.dataset.pageId)
    return;
  event.preventDefault();
  const from = project.pages.findIndex((page) => page.id === draggedPageId);
  const to = project.pages.findIndex(
    (page) => page.id === target.dataset.pageId,
  );
  if (from < 0 || to < 0) return;
  const [page] = project.pages.splice(from, 1);
  project.pages.splice(to, 0, page);
  draggedPageId = "";
  stopPlayback();
  refreshProjectUI();
  persistProject();
});
$("#project-title").addEventListener("input", () => {
  project.title = $("#project-title").value.trim() || "未命名故事";
  $(".frame-story").textContent = project.title;
  persistProject();
});
$("#script-editor").addEventListener("input", () => {
  const page = currentPage();
  if (!page) return;
  page[project.activeScript] = $("#script-editor").value;
  if (["narration", "translation"].includes(project.activeScript))
    delete page.audioUrl;
  $("#script-characters").textContent =
    [...page[project.activeScript]].length + " 字";
  $("#frame-subtitle").textContent = page.narration || page.translation || "";
  if (project.activeScript === "translation")
    void renderPreviewTranslationOverlay(page);
  persistProject();
});
$("#frame-duration").addEventListener("change", (event) => {
  const page = currentPage();
  if (!page) return;
  page.duration = Math.max(1, Math.min(120, Number(event.target.value) || 6));
  renderPageList();
  persistProject();
});
$("#script-tabs").addEventListener("click", (event) => {
  const button = event.target.closest("[data-script]");
  if (!button) return;
  project.activeScript = button.dataset.script;
  $$("#script-tabs button").forEach((item) =>
    item.classList.toggle("active", item === button),
  );
  updatePreview();
  persistProject();
});
$("#preview-mode").addEventListener("click", (event) => {
  const button = event.target.closest("[data-mode]");
  if (!button) return;
  $$("#preview-mode button").forEach((item) => {
    item.classList.toggle("active", item === button);
    item.setAttribute("aria-pressed", String(item === button));
  });
  updatePreview();
  fitPreview();
});
$("#preview-image").addEventListener("load", () => {
  fitPreview();
  void renderPreviewTranslationOverlay(currentPage());
});
$("#voice-speed").addEventListener("input", (event) => {
  project.speed = Number(event.target.value);
  project.pages.forEach((page) => {
    delete page.audioUrl;
  });
  $("#voice-speed-value").textContent = project.speed.toFixed(1) + "×";
  const fill = ((project.speed - 0.7) / 0.8) * 100;
  event.target.style.background =
    "linear-gradient(to right,#8cddc8 " + fill + "%,#e3ece7 " + fill + "%)";
  persistProject();
});
const fieldBindings = [
  ["#voice-select", "voice"],
  ["#target-language", "language"],
  ["#narration-tone", "tone"],
  ["#video-ratio", "ratio"],
  ["#resolution", "resolution"],
  ["#video-subtitles", "subtitles"],
  ["#video-motion", "motion"],
];
fieldBindings.forEach(([selector, key]) => {
  $(selector).addEventListener("change", (event) => {
    project[key] =
      event.target.type === "checkbox"
        ? event.target.checked
        : key === "resolution"
          ? Number(event.target.value)
          : event.target.value;
    if (key === "voice")
      project.pages.forEach((page) => {
        delete page.audioUrl;
      });
    updatePreview();
    fitPreview();
    persistProject();
  });
});

$("#file-input").addEventListener("change", (event) => {
  handleFiles(event.target.files);
  event.target.value = "";
});
[
  "#import-trigger",
  "#add-pages",
  "#empty-import",
  "#search-local-import",
  "#translation-import",
  "#translation-add-page",
  "#translation-empty-import",
].forEach((selector) =>
  $(selector).addEventListener("click", () => $("#file-input").click()),
);
$("#search-form").addEventListener("submit", searchManga);
$("#search-results").addEventListener("error", (event) => {
  const image = event.target.closest(".manga-cover img");
  if (!image) return;
  const placeholder = document.createElement("div");
  placeholder.className = "manga-cover-placeholder";
  placeholder.innerHTML = icon("image") + "<span>封面暂缺</span>";
  image.replaceWith(placeholder);
}, true);
let pixivPage = 1;
async function loadPixivSeries(page = 1) {
  const results = $("#pixiv-results");
  results.textContent = "正在查找 Pixiv 系列…";
  try {
    const data = await api("/api/pixiv/series", {
      method: "POST",
      body: JSON.stringify({ url: $("#pixiv-url").value.trim(), cookie: $("#pixiv-cookie").value, page }),
    });
    pixivPage = data.page;
    results.innerHTML = data.works.map((work) => `<div class="chapter-row"><div><h3>${escapeHTML(work.title)}</h3><p>${work.pageCount ? `${Number(work.pageCount)} 页` : "页数未知"}${work.unavailable ? " · 无法访问" : ""}</p></div><button class="button secondary" type="button" data-pixiv-import="${escapeHTML(work.id)}" data-pixiv-title="${escapeHTML(work.title || "")}" ${work.unavailable ? "disabled" : ""}>导入作品</button></div>`).join("") || '<p class="chapter-empty">该页没有可访问的作品。</p>';
    results.insertAdjacentHTML("beforeend", `<div class="chapter-controls"><span>第 ${data.page} 页 · 共 ${data.total} 部</span>${data.page > 1 ? '<button type="button" class="button secondary" data-pixiv-page="prev">上一页</button>' : ""}${data.hasNext ? '<button type="button" class="button secondary" data-pixiv-page="next">下一页</button>' : ""}</div>`);
  } catch (error) {
    results.textContent = error.message;
  }
}
$("#pixiv-form").addEventListener("submit", (event) => { event.preventDefault(); loadPixivSeries(); });
$("#pixiv-results").addEventListener("click", async (event) => {
  const pageButton = event.target.closest("[data-pixiv-page]");
  if (pageButton) return loadPixivSeries(pixivPage + (pageButton.dataset.pixivPage === "next" ? 1 : -1));
  const button = event.target.closest("[data-pixiv-import]");
  if (!button) return;
  if (importBusy) return showError("已有漫画正在导入，请稍候完成后再添加。 ");
  importBusy = true;
  button.disabled = true;
  button.textContent = "正在导入…";
  const progressId = crypto.randomUUID();
  updateImportProgress("正在读取 Pixiv 漫画页面…", null);
  const stopMonitoring = monitorRemoteImport(progressId);
  try {
    const result = await api("/api/pixiv/import", { method: "POST", body: JSON.stringify({ id: button.dataset.pixivImport, title: button.dataset.pixivTitle || "", cookie: $("#pixiv-cookie").value, progressId }) });
    finishImportProgress(
      result.shelf
        ? `已把《${button.dataset.pixivTitle || "Pixiv 作品"}》${result.pages.length} 页存进漫画柜。`
        : `已导入《${button.dataset.pixivTitle || "Pixiv 作品"}》${result.pages.length} 页。`,
    );
    await openImportedShelf(result.shelf, result.pages);
    if (result.shelf) toast("已存入漫画柜，勾选章节即可开始翻译。");
  } catch (error) {
    finishImportProgress(error.message, true);
    showError(error);
  } finally {
    stopMonitoring();
    button.disabled = false;
    button.textContent = "导入作品";
    importBusy = false;
  }
});
$("#daily-refresh").addEventListener("click", loadDailyManga);
$("#search-language").addEventListener("change", loadDailyManga);
$("#daily-genre").addEventListener("change", () => {
  if (currentSearchQuery) return;
  renderSearchResults(searchResults, "", dailyWarnings);
  const summary = $("#search-summary");
  const text = summary.lastElementChild;
  if (text) {
    const total = searchResults.length;
    const shown = $$(".manga-card", $("#search-results")).length;
    text.textContent = `${dailyLoadedDate || shanghaiDate()}（北京时间） · ${total} 条 · 显示 ${shown} 条${dailyWarnings.length ? ` · ${dailyWarnings.join("，")}` : ""}`;
  }
});
$("#search-results").addEventListener("click", (event) => {
  if (event.target.closest('[data-action="import"]'))
    return $("#file-input").click();
  if (event.target.closest('[data-action="retry-search"]'))
    return searchManga();
  if (event.target.closest('[data-action="retry-daily"]'))
    return loadDailyManga();
  const card = event.target.closest(".manga-card");
  if (card && searchResults[Number(card.dataset.index)]) {
    const manga = searchResults[Number(card.dataset.index)];
    if (manga.official) window.open(safeUrl(manga.rawUrl), "_blank", "noopener,noreferrer");
    else chooseManga(manga);
  }
});
$("#chapter-list").addEventListener("change", (event) => {
  if (event.target.closest(".chapter-check")) updateChapterSelection();
});
$("#chapter-select-all").addEventListener("click", () => {
  const boxes = $$("#chapter-list .chapter-check");
  const allChecked = boxes.length > 0 && boxes.every((box) => box.checked);
  boxes.forEach((box) => {
    box.checked = !allChecked;
  });
  updateChapterSelection();
});
$("#chapter-select-none").addEventListener("click", () => {
  $$("#chapter-list .chapter-check").forEach((box) => {
    box.checked = false;
  });
  updateChapterSelection();
});
$("#chapter-import-selected").addEventListener("click", () => void importSelectedChapters());
$("#archive-comic").addEventListener("click", () => void archiveCurrentProject());
$("#library-search").addEventListener("input", (event) => {
  libraryQuery = event.target.value;
  renderLibrary();
});
$("#library-refresh").addEventListener("click", () => void loadLibrary(true));
$("#library-empty-translate").addEventListener("click", () => switchView("translation"));
$("#library-back").addEventListener("click", () => closeLibraryDetail());
$("#library-grid").addEventListener("click", (event) => {
  const card = event.target.closest("[data-library-series]");
  if (card) openLibrarySeries(card.dataset.librarySeries);
});
$("#library-chapters").addEventListener("change", (event) => {
  const box = event.target.closest(".shelf-check");
  if (!box) return;
  const key = libraryChapterKey(box.dataset.series, box.dataset.chapter);
  if (box.checked) librarySelected.add(key);
  else librarySelected.delete(key);
  updateLibrarySelection();
});
$("#library-select-untranslated").addEventListener("click", () => selectUntranslatedLibraryChapters());
$("#library-select-none").addEventListener("click", () => clearLibrarySelection());
$("#library-translate-selected").addEventListener("click", () => void translateSelectedChapters());
$("#library-chapters").addEventListener("click", (event) => {
  const read = event.target.closest("[data-read-chapter]");
  if (read) return void openReader(read.dataset.series, read.dataset.readChapter);
  const load = event.target.closest("[data-load-chapter]");
  if (load) return void loadChapterIntoProject(load.dataset.series, load.dataset.loadChapter);
  const remove = event.target.closest("[data-delete-chapter]");
  if (remove)
    return void deleteShelfChapter(remove.dataset.series, remove.dataset.deleteChapter);
});
$("#library-rename").addEventListener("click", () => openRenameDialog());
$("#library-rename-form").addEventListener("submit", (event) => void submitRename(event));
$("#library-rename-dialog").addEventListener("click", (event) => {
  if (event.target.closest("[data-close]")) closeDialog($("#library-rename-dialog"));
});
$("#library-delete-series").addEventListener("click", () => void deleteShelfSeries(libraryOpenSeries));
$("#reader-close").addEventListener("click", () => closeReader());
$("#reader-prev").addEventListener("click", () => readerStep(-1));
$("#reader-next").addEventListener("click", () => readerStep(1));
$("#reader-load").addEventListener("click", () => {
  if (!readerChapter) return;
  const target = { seriesId: readerChapter.seriesId, chapterId: readerChapter.id };
  closeReader();
  void loadChapterIntoProject(target.seriesId, target.chapterId);
});
document.addEventListener("keydown", (event) => {
  if (!$("#library-reader-dialog").open) return;
  if (event.target.closest?.("input, textarea, select")) return;
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    readerStep(-1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    readerStep(1);
  }
});
$("#library-reader-dialog").addEventListener("close", () => {
  readerToken += 1;
  readerChapter = null;
  readerIndex = 0;
});
$$(".nav-item[data-view]").forEach((button) =>
  button.addEventListener("click", () => switchView(button.dataset.view)),
);
["#settings-open", "#engine-settings"].forEach((selector) =>
  $(selector).addEventListener("click", () => {
    populateSettingsDialog();
    openDialog($("#settings-dialog"));
  }),
);
$$(".modal-close").forEach((button) =>
  button.addEventListener("click", () => closeDialog(button.closest("dialog"))),
);
$$(".modal").forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    )
      closeDialog(dialog);
  });
});
$("#toggle-key").addEventListener("click", () => {
  const input = $("#api-key");
  input.type = input.type === "password" ? "text" : "password";
});
$("#vision-start").addEventListener("click", () => runVisionAction("start"));
$("#vision-stop").addEventListener("click", () => runVisionAction("stop"));
$("#settings-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = $("#save-settings");
  button.disabled = true;
  $("#settings-error").hidden = true;
  const body = {
    visionProvider: $("#vision-provider").value,
    baseUrl: $("#api-base").value.trim(),
    visionModel: $("#vision-model").value.trim(),
    ttsModel: $("#tts-model").value.trim(),
    voice: $("#custom-voice").value.trim(),
  };
  if ($("#api-key").value.trim()) body.apiKey = $("#api-key").value.trim();
  try {
    const result = await api("/api/settings", {
      method: "PUT",
      body: JSON.stringify(body),
    });
    apiSettings = { ...apiSettings, ...result };
    await checkStatus();
    closeDialog($("#settings-dialog"));
    $("#api-key").value = "";
    toast("创作引擎设置已保存。");
  } catch (error) {
    $("#settings-error").hidden = false;
    $("#settings-error").textContent = error.message;
  } finally {
    button.disabled = false;
  }
});
$("#translate-button").addEventListener("click", () => switchView("translation"));
$("#translation-model").addEventListener("change", (event) => {
  project.translationModel = event.target.value;
  persistProject();
});
$("#translate-comic").addEventListener("click", () => {
  if (!project.pages.length) return showError("请先导入整篇漫画的页面。");
  if (activeJobs.some((job) => job.projectId === project.projectId && job.type === "translate" && isRunning(job)))
    return toast("整篇漫画正在翻译中，请稍候。");
  void startJob("translate", project.pages);
});
$("#translate-page").addEventListener("click", () => {
  const page = currentPage();
  if (!page) return showError("请先选择要翻译的漫画页。");
  if (activeJobs.some((job) => job.projectId === project.projectId && job.type === "translate" && isRunning(job)))
    return toast("漫画正在翻译中，请稍候。");
  void startJob("translate", [page]);
});
$("#translation-retry-failed").addEventListener("click", () => {
  const ids = new Set(String($("#translation-retry-failed").dataset.pages || "").split(",").filter(Boolean));
  const targetPages = project.pages.filter((page) => ids.has(page.id));
  if (!targetPages.length) return toast("没有需要重试的页面。");
  if (activeJobs.some((job) => job.projectId === project.projectId && job.type === "translate" && isRunning(job)))
    return toast("漫画正在翻译中，请稍候。");
  void startJob("translate", targetPages);
});
$("#download-translated-page").addEventListener("click", () => void downloadTranslatedPage());
$("#translation-page-list").addEventListener("click", (event) => {
  const deleteButton = event.target.closest("[data-delete-translation-page]");
  if (deleteButton) {
    event.preventDefault();
    void deleteTranslationPage(deleteButton.dataset.deleteTranslationPage);
    return;
  }
  const button = event.target.closest("[data-translation-page]");
  if (!button) return;
  project.selected = button.dataset.translationPage;
  renderPageList();
  persistProject();
});
$("#translation-block-list").addEventListener("input", (event) => {
  const page = currentPage();
  if (!page) return;
  if (event.target.matches("[data-translation-index]")) {
    const block = translationBlocks(page)[Number(event.target.dataset.translationIndex)];
    if (!block) return;
    block.translation = event.target.value;
    page.translation = translationBlocks(page).map((item) => item.translation).filter(Boolean).join("\n");
    renderTranslationOverlay(page);
  } else if (event.target.matches("[data-translation-fallback]")) {
    page.translation = event.target.value;
  } else return;
  persistProject();
});
$("#voice-button").addEventListener("click", () => startJob("voice"));
$("#pipeline-button").addEventListener("click", () => startJob("pipeline"));
$("#export-top").addEventListener("click", async () => {
  if (!project.pages.length) return showError("先导入漫画页，再生成视频。");
  const selectedPages = includedPages();
  if (!selectedPages.length) return showError("请先选择用于视频的漫画页。");
  if (
    activeJobs.some(
      (job) => isRunning(job) && ["pipeline", "render"].includes(job.type),
    )
  ) {
    switchView("jobs");
    return toast("视频制作任务已经在队列中。");
  }
  if (selectedPages.some((page) => !page.narration && !page.translation))
    return startJob("pipeline");
  if (!selectedPages.every((page) => page.audioUrl)) {
    toast("正在根据解说生成配音并合成视频。");
  }
  await startJob("render");
});
$("#srt-download").addEventListener("click", downloadSrt);
$("#download-project").addEventListener("click", downloadProject);
$("#audition-line").addEventListener("click", (event) => {
  const text = $("#script-editor").value.trim();
  if (!text) return showError("先写下一句解说，再试听。");
  void auditionVoice(event.currentTarget, text);
});
$("#audition-voice").addEventListener("click", (event) => {
  void auditionVoice(event.currentTarget, "你好，一起来看看今天的漫画吧。");
});
$("#play-preview").addEventListener("click", () => {
  if (playIndex >= 0) stopPlayback();
  else
    playPage(
      Math.max(
        0,
        includedPages().findIndex((page) => page.id === project.selected),
      ),
    );
});
$("#previous-page").addEventListener("click", () => {
  const index = Math.max(
    0,
    project.pages.findIndex((page) => page.id === project.selected) - 1,
  );
  stopPlayback();
  project.selected = project.pages[index]?.id || "";
  updatePreview();
  persistProject();
});
$("#next-page").addEventListener("click", () => {
  const index = Math.min(
    project.pages.length - 1,
    project.pages.findIndex((page) => page.id === project.selected) + 1,
  );
  stopPlayback();
  project.selected = project.pages[index]?.id || "";
  updatePreview();
  persistProject();
});
$("#preview-mute").addEventListener("click", () => {
  const index = playIndex;
  stopPlayback();
  muted = !muted;
  $("#preview-mute").setAttribute("aria-pressed", String(muted));
  $("#preview-mute").innerHTML = icon(muted ? "muted" : "volume");
  $("#preview-mute").title = muted ? "开启配音试听" : "关闭配音试听";
  if (index >= 0) playPage(index);
});
$("#fullscreen").addEventListener("click", async () => {
  try {
    if (!document.fullscreenElement) await $("#stage").requestFullscreen();
    else await document.exitFullscreen();
  } catch {
    showError("全屏预览不可用，请尝试 F11。");
  }
});
$("#new-project").addEventListener("click", () => {
  $("#new-title").value = "";
  openDialog($("#new-dialog"));
  setTimeout(() => $("#new-title").focus(), 50);
});
$("#new-save-first").addEventListener("click", downloadProject);
$("#confirm-new").addEventListener("click", () => {
  project = {
    ...initialProject,
    title: $("#new-title").value.trim() || "未命名故事",
    pages: [],
    selected: "",
    isSample: false,
    projectId: crypto.randomUUID(),
  };
  stopPlayback();
  refreshProjectUI();
  persistProject();
  closeDialog($("#new-dialog"));
  switchView("workspace");
  toast("新项目已创建，可以导入漫画图片。");
});
$("#jobs-clear-finished").addEventListener("click", () => void clearFinishedJobs());
$("#jobs-list").addEventListener("click", async (event) => {
  const action = event.target.closest("[data-action]")?.dataset.action;
  if (action === "view-workspace") return switchView("workspace");
  const job = activeJobs.find(
    (item) => item.id === event.target.closest("[data-job-id]")?.dataset.jobId,
  );
  if (!job) return;
  if (action === "delete-job") {
    await removeJob(job.id);
  } else if (action === "cancel-job") {
    try {
      await api("/api/jobs/" + encodeURIComponent(job.id) + "/cancel", {
        method: "POST",
        body: "{}",
      });
      toast("已请求取消任务。");
    } catch (error) {
      showError(error);
    }
  } else if (action === "retry-job") {
    if (job.type === "translate") {
      if (job.projectId !== project.projectId)
        return showError("请打开原项目后重新翻译整篇漫画。");
      const pageIds = new Set((job.inputSnapshot || []).map((page) => page.id));
      const pages = job.singlePage
        ? project.pages.filter((page) => pageIds.has(page.id))
        : project.pages;
      if (!pages.length) return showError("原漫画页面已删除，请重新导入。 ");
      return await startJob("translate", pages);
    }
    if (!job.singlePage) return await startJob(job.type);
    if (job.projectId !== project.projectId)
      return showError("请打开原项目后重新翻译当前页。");
    const page = project.pages.find((item) => item.id === job.inputSnapshot?.[0]?.id);
    if (!page) return showError("原漫画页面已删除，请选择其他页面。");
    await startJob(job.type, [page]);
  }
});
let dragDepth = 0;
document.addEventListener("dragenter", (event) => {
  if ([...event.dataTransfer.types].includes("Files")) {
    dragDepth += 1;
    $("#drop-overlay").hidden = false;
  }
});
document.addEventListener("dragleave", (event) => {
  if ([...event.dataTransfer.types].includes("Files")) {
    dragDepth = Math.max(0, dragDepth - 1);
    if (!dragDepth) $("#drop-overlay").hidden = true;
  }
});
document.addEventListener("dragover", (event) => {
  if ([...event.dataTransfer.types].includes("Files")) event.preventDefault();
});
document.addEventListener("drop", (event) => {
  if ([...event.dataTransfer.types].includes("Files")) {
    event.preventDefault();
    dragDepth = 0;
    $("#drop-overlay").hidden = true;
    handleFiles(event.dataTransfer.files);
  }
});
function fitPreview() {
  const stage = $("#stage");
  const frame = $("#video-frame");
  if (stage.clientWidth === 0) return;
  const computed = getComputedStyle(stage);
  const availableWidth =
    stage.clientWidth -
    parseFloat(computed.paddingLeft) -
    parseFloat(computed.paddingRight);
  const availableHeight =
    stage.clientHeight -
    parseFloat(computed.paddingTop) -
    parseFloat(computed.paddingBottom);
  const [w, h] = (project.ratio || "9:16").split(":").map(Number);
  // 「中文译文」像漫画柜阅读器一样贴合页面显示，不留黑边。
  const image = $("#preview-image");
  const pageRatio =
    $('#preview-mode .active')?.dataset.mode === "translation" && image.naturalWidth && image.naturalHeight
      ? image.naturalWidth / image.naturalHeight
      : 0;
  const ratio = pageRatio || w / h;
  const width = Math.max(0, Math.min(availableWidth, availableHeight * ratio));
  frame.style.width = width + "px";
  frame.style.height = width / ratio + "px";
  // 画面尺寸变了，译文覆盖层要按新尺寸重新排版。
  void renderPreviewTranslationOverlay(currentPage());
}
new ResizeObserver(fitPreview).observe($("#stage"));
refreshProjectUI();
fitPreview();
persistProject();
checkStatus();
void loadLibrary();
activeJobs.filter(isRunning).forEach((job) => {
  updateJobProgress(job);
  pollJob(job.id);
});
updateJobBadge();
setInterval(() => {
  if (!$("#view-search").hidden && dailyLoadedDate && dailyLoadedDate !== shanghaiDate()) loadDailyManga();
}, 60000);

