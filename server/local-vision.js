import { existsSync } from "node:fs";
import { spawn, execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const directory = path.join(root, ".runtime", "vision");
const executable = path.join(directory, "bin", "llama-server.exe");
const model = path.join(directory, "Qwen3VL-4B-Instruct-Q4_K_M.gguf");
const projector = path.join(directory, "mmproj-Qwen3VL-4B-Instruct-F16.gguf");
const port = 48931;
export const localVisionModel = "mansu-vision";
export const localVisionUrl = `http://127.0.0.1:${port}/v1`;
let processHandle;
let starting;
let stopping;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export function localVisionInstalled() {
  return [executable, model, projector].every(existsSync);
}

async function modelAvailable() {
  try {
    const response = await fetch(`${localVisionUrl}/models`, { signal: AbortSignal.timeout(1500) });
    if (!response.ok) return false;
    const result = await response.json();
    return result.data?.some((item) => item.id === localVisionModel) || false;
  } catch {
    return false;
  }
}

/** 本机视觉模型是否已在运行（以服务端口可响应为准）。 */
export async function localVisionRunning() {
  if (!localVisionInstalled()) return false;
  return modelAvailable();
}

/** 查询监听指定端口的进程 PID，用于接管外部启动的实例。 */
function pidListeningOnPort(target) {
  if (process.platform !== "win32") return 0;
  try {
    const output = execFileSync("netstat", ["-ano", "-p", "TCP"], {
      encoding: "utf8",
      windowsHide: true,
    });
    const matcher = new RegExp(`^\\s*TCP\\s+\\S+:${target}\\s+\\S+\\s+LISTENING\\s+(\\d+)\\s*$`, "m");
    const match = output.match(matcher);
    return match ? Number(match[1]) : 0;
  } catch {
    return 0;
  }
}

/** 结束进程（Windows 下连同子进程一起终止）。 */
function killProcessTree(pid) {
  if (!pid || pid === process.pid) return;
  try {
    if (process.platform === "win32") {
      execFileSync("taskkill", ["/PID", String(pid), "/T", "/F"], {
        stdio: "ignore",
        windowsHide: true,
      });
    } else {
      process.kill(pid, "SIGTERM");
    }
  } catch {
    // 进程可能已退出，忽略。
  }
}

export async function ensureLocalVision() {
  if (!localVisionInstalled()) throw new Error("本地视觉模型文件不完整，请检查 .runtime/vision。 ");
  if (await modelAvailable()) return;
  if (starting) return starting;
  starting = (async () => {
    let failure = "";
    let exited = false;
    const child = spawn(executable, ["-m", model, "--mmproj", projector, "--host", "127.0.0.1", "--port", String(port), "--alias", localVisionModel, "--ctx-size", "12288", "--image-min-tokens", "1024", "--slot-prompt-similarity", "1.01", "--n-gpu-layers", "99", "--parallel", "1"], { windowsHide: true, stdio: ["ignore", "ignore", "pipe"] });
    processHandle = child;
    child.stderr.on("data", (chunk) => { failure = (failure + chunk.toString()).slice(-3000); });
    child.on("error", (error) => { failure = error.message; exited = true; });
    child.on("exit", () => { exited = true; if (processHandle === child) processHandle = undefined; });
    const deadline = Date.now() + 120000;
    while (Date.now() < deadline) {
      if (await modelAvailable()) return;
      if (exited) throw new Error(`本地视觉模型启动失败。${failure.slice(-600)}`);
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
    child.kill();
    throw new Error("本地视觉模型启动超时，请重试。");
  })();
  try { await starting; } finally { starting = undefined; }
}

/**
 * 停止本机视觉模型服务。
 * 优先结束自己拉起的子进程；若模型由外部启动，则按端口反查 PID 后终止。
 */
export async function stopLocalVision() {
  if (stopping) return stopping;
  stopping = (async () => {
    // 若正处于启动流程中，先等待其结束，避免端口残留。
    if (starting) {
      try { await starting; } catch { /* 启动失败无需处理 */ }
    }
    const child = processHandle;
    if (child?.pid) {
      killProcessTree(child.pid);
      try { child.kill(); } catch { /* 已退出 */ }
      processHandle = undefined;
    }
    const fallbackPid = pidListeningOnPort(port);
    if (fallbackPid) killProcessTree(fallbackPid);

    const deadline = Date.now() + 10000;
    while (Date.now() < deadline) {
      if (!(await modelAvailable())) return { running: false };
      await sleep(300);
    }
    return { running: await modelAvailable() };
  })();
  try { return await stopping; } finally { stopping = undefined; }
}

process.on("exit", () => processHandle?.kill());
