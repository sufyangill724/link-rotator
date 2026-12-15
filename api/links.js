import {
  isAuthed,
  isValidUrl,
  json,
  MAX_LINKS,
  parseBody,
  readLinks,
  storageConfigured,
  writeLinks,
} from "./_lib.js";

export default async function handler(req, res) {
  if (!isAuthed(req)) return json(res, 401, { error: "Login required" });
  if (!storageConfigured()) {
    return json(res, 500, { error: "Upstash Redis storage connect nahi hai" });
  }
  try {
    if (req.method === "GET") return json(res, 200, { links: await readLinks() });
    if (req.method === "POST") {
      const body = parseBody(req);
      const incoming = Array.isArray(body.links) ? body.links : null;
      if (!incoming) return json(res, 400, { error: "links array chahiye" });
      if (incoming.length > MAX_LINKS) {
        return json(res, 400, { error: `Zyada se zyada ${MAX_LINKS} links rakh sakte ho` });
      }
      const clean = [];
      for (const item of incoming) {
        const url = String(item?.url || "").trim();
        if (!url) continue;
        if (!isValidUrl(url)) return json(res, 400, { error: `Ye link sahi nahi hai: ${url}` });
        clean.push({
          label: String(item?.label || "").trim().slice(0, 60),
          url,
          enabled: item?.enabled !== false,
        });
      }
      await writeLinks(clean);
      return json(res, 200, { ok: true, links: clean });
    }
    return json(res, 405, { error: "Method not allowed" });
  } catch {
    return json(res, 500, { error: "Storage error — thodi dair baad try karo" });
  }
}
