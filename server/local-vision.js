import { existsSync } from "node:fs";
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const directory = path.join(root, ".runtime", "vision");
const executable = path.join(directory, "bin", "llama-server.exe");
const model = path.join(directory, "Qwen3VL-4B-Instruct-Q4_K_M.gguf");
const projector = path.join(directory, "mmproj-Qwen3VL-4B-Instruct-F16.gguf");
export const localVisionModel = "mansu-vision";
export const localVisionUrl = "http://127.0.0.1:48931/v1";
let processHandle;
let starting;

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

export async function ensureLocalVision() {
  if (!localVisionInstalled()) throw new Error("本地视觉模型文件不完整，请检查 .runtime/vision。 ");
  if (await modelAvailable()) return;
  if (starting) return starting;
  starting = (async () => {
    let failure = "";
    let exited = false;
    const child = spawn(executable, ["-m", model, "--mmproj", projector, "--host", "127.0.0.1", "--port", "48931", "--alias", localVisionModel, "--ctx-size", "12288", "--image-min-tokens", "1024", "--slot-prompt-similarity", "1.01", "--n-gpu-layers", "99", "--parallel", "1"], { windowsHide: true, stdio: ["ignore", "ignore", "pipe"] });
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

process.on("exit", () => processHandle?.kill());
