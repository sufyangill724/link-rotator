# Link Rotator — Vercel version (free vercel.app domain)

Ek permanent link share karo, peeche 6–8 Adsterra direct links random rotate honge.
Admin panel `/admin` par hai. Link deactivate ho jaye to sirf panel mein badlo.

## Deploy steps (Vercel dashboard se)

1. Is folder ko apne GitHub repo mein push karo (private repo theek hai).
2. Vercel → **Add New → Project** → repo import karo → **Deploy**.
   Tumhe free domain milega, masalan `link-rotator-xyz.vercel.app`.
3. Project ki **Storage** tab → **Create Database / Marketplace** → **Upstash Redis**
   (free plan) banao aur is project se **connect** karo.
   Env variables (`UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`) khud add ho jayenge.
4. **Settings → Environment Variables** mein add karo:
   - `ADMIN_PASSWORD` = apna mazboot password (Production tick karo)
5. **Deployments → Redeploy** karo (env variables redeploy ke baad hi live hote hain).
6. `https://link-rotator-xyz.vercel.app/admin` kholo, login karo,
   apne 6–8 direct links paste karo (bulk box mein ek saath bhi), **Save** karo.
7. Share link: `https://link-rotator-xyz.vercel.app/` — har click par random ON link khulega.

## Baad mein apni domain

Domain purchase karke isi Vercel project ki **Settings → Domains** mein add kar do,
masalan `go.tumhari-domain.com`. Links aur admin panel waisay ke waisay rahenge,
sirf share link naya domain ho jayega.

**Isi liye vercel.app wala link sirf test ke liye rakho** — asal traffic par
share domain purchase ke baad hi karna, warna domain badalne par har jagah
link dobara change karna parega.

**Nova Topup wali domain (`novatopup.shop`) is par mat lagana** — store ki
reputation aur payments usi domain par hain.

## Roz ka istemal

- Link deactivate ho: `/admin` → purana delete/OFF, naya paste → Save. Foran live.
- Apne link ko khud baar baar click karke test mat karo — Adsterra self-click ko fraud samajhta hai.
