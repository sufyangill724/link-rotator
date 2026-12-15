import { isValidUrl, readLinks, storageConfigured, SETUP_MSG } from "./_lib.js";

export default async function handler(req, res) {
  if (!storageConfigured()) {
    res.writeHead(500, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
    return res.end(`<h1>Setup adhoora hai</h1><p>${SETUP_MSG}</p>`);
  }
  try {
    const links = await readLinks();
    const active = links.filter((l) => l.enabled && isValidUrl(l.url));
    if (active.length === 0) {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
      return res.end(
        `<h1>Abhi koi link active nahi hai</h1><p>Admin panel mein ja kar links add karo: <a href="/admin">/admin</a></p>`
      );
    }
    const pick = active[Math.floor(Math.random() * active.length)];
    res.writeHead(302, {
      Location: pick.url,
      "Cache-Control": "no-store, no-cache, must-revalidate",
    });
    return res.end();
  } catch {
    res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" });
    return res.end("Storage error — thodi dair baad try karo.");
  }
}
