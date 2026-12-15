import { COOKIE_NAME, json } from "./_lib.js";

export default async function handler(req, res) {
  return json(res, 200, { ok: true }, {
    "Set-Cookie": `${COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`,
  });
}
