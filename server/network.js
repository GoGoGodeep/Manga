import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { ProxyAgent, fetch as proxyFetch } from "undici";

const execFileAsync = promisify(execFile);
let cachedProxy = "";
let proxyAgent = null;
let lastProxyCheck = 0;

function environmentProxy() {
  return process.env.HTTPS_PROXY || process.env.https_proxy ||
    process.env.ALL_PROXY || process.env.all_proxy ||
    process.env.HTTP_PROXY || process.env.http_proxy || "";
}

function validProxyUrl(value) {
  try {
    const url = new URL(value.includes("://") ? value : `http://${value}`);
    if (!(["http:", "https:"].includes(url.protocol)) || !url.hostname || url.pathname !== "/" || url.search || url.hash)
      return "";
    return url.href;
  } catch {
    return "";
  }
}

async function configuredProxy() {
  const fromEnvironment = validProxyUrl(environmentProxy());
  if (fromEnvironment) return fromEnvironment;
  if (process.platform !== "win32") return "";
  try {
    const { stdout } = await execFileAsync("reg.exe", [
      "query",
      "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Internet Settings",
    ], { timeout: 5000, windowsHide: true });
    if (!/ProxyEnable\s+REG_DWORD\s+0x1\b/i.test(stdout)) return "";
    const raw = stdout.match(/ProxyServer\s+REG_SZ\s+([^\r\n]+)/i)?.[1]?.trim() || "";
    const value = raw.includes(";")
      ? raw.split(";").find((item) => /^https=/i.test(item.trim()))?.split("=").slice(1).join("=").trim() ||
        raw.split(";").find((item) => /^http=/i.test(item.trim()))?.split("=").slice(1).join("=").trim() || ""
      : raw;
    return validProxyUrl(value);
  } catch {
    return "";
  }
}

async function systemProxyAgent() {
  if (Date.now() - lastProxyCheck < 30000) return proxyAgent;
  lastProxyCheck = Date.now();
  const proxy = await configuredProxy();
  if (proxy !== cachedProxy) {
    const previous = proxyAgent;
    proxyAgent = proxy ? new ProxyAgent(proxy) : null;
    cachedProxy = proxy;
    if (previous) void previous.close();
  }
  return proxyAgent;
}

export async function fetchWithSystemProxy(url, options = {}) {
  const dispatcher = await systemProxyAgent();
  if (dispatcher) {
    try {
      return await proxyFetch(url, { ...options, dispatcher });
    } catch {
      // Preserve the existing direct-access fallback when the proxy is unavailable.
    }
  }
  return fetch(url, options);
}
