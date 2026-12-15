import { checkPassword, json, parseBody, sessionCookie } from "./_lib.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return json(res, 405, { error: "Method not allowed" });
  if (!process.env.ADMIN_PASSWORD) {
    return json(res, 500, { error: "ADMIN_PASSWORD env variable set nahi hai" });
  }
  const { password } = parseBody(req);
  if (!checkPassword(password || "")) return json(res, 401, { error: "Password ghalat hai" });
  return json(res, 200, { ok: true }, { "Set-Cookie": sessionCookie() });
}
