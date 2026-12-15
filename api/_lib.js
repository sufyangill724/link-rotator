import crypto from "node:crypto";

export const COOKIE_NAME = "rotator_admin";
export const SESSION_DAYS = 7;
export const MAX_LINKS = 50;
const KV_KEY = "links";

function storageEnv() {
  return {
    url: process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "",
    token: process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "",
  };
}

export function storageConfigured() {
  const { url, token } = storageEnv();
  return Boolean(url && token);
}

export async function readLinks() {
  const { url, token } = storageEnv();
  const res = await fetch(`${url}/get/${KV_KEY}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Storage read fail");
  const data = await res.json();
  if (!data.result) return [];
  try {
    const parsed = JSON.parse(data.result);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function writeLinks(links) {
  const { url, token } = storageEnv();
  const res = await fetch(`${url}/set/${KV_KEY}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "text/plain" },
    body: JSON.stringify(links),
  });
  if (!res.ok) throw new Error("Storage write fail");
}

export function isValidUrl(value) {
  try {
    const u = new URL(value);
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}

export function parseBody(req) {
  if (!req.body) return {};
  if (typeof req.body === "object") return req.body;
  try {
    return JSON.parse(req.body);
  } catch {
    return {};
  }
}

export function json(res, status, data, headers = {}) {
  res.writeHead(status, {
    "Content-Type": "application/json",
    "Cache-Control": "no-store",
    ...headers,
  });
  res.end(JSON.stringify(data));
}

function sign(secret, message) {
  return crypto.createHmac("sha256", secret).update("rotator:" + message).digest("hex");
}

function safeEqual(a, b) {
  const ha = crypto.createHash("sha256").update(String(a)).digest();
  const hb = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

export function checkPassword(given) {
  if (!process.env.ADMIN_PASSWORD) return false;
  return safeEqual(given, process.env.ADMIN_PASSWORD);
}

export function sessionCookie() {
  const exp = Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000;
  const sig = sign(process.env.ADMIN_PASSWORD, String(exp));
  return `${COOKIE_NAME}=${exp}.${sig}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${SESSION_DAYS * 24 * 60 * 60}`;
}

export function isAuthed(req) {
  if (!process.env.ADMIN_PASSWORD) return false;
  const cookie = req.headers.cookie || "";
  const match = cookie.match(new RegExp(`(?:^|;\\s*)${COOKIE_NAME}=([^;]+)`));
  if (!match) return false;
  const [exp, sig] = match[1].split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  return safeEqual(sig, sign(process.env.ADMIN_PASSWORD, exp));
}

export const SETUP_MSG =
  "Setup adhoora hai: Vercel project mein Upstash Redis storage connect karo aur ADMIN_PASSWORD env variable add karke redeploy karo.";
