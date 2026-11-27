# STUDY PREMIUM — v4 (Developer: OP)

Content (batches, lectures, notes, video) is fetched live from https://nt-study-bison.space-z.ai (change with env `UPSTREAM`).
"Study Bison" + bison emoji -> **STUDY PREMIUM** everywhere (server-side + browser safety net), new logo applied.

## Deploy
| Platform | How | Admin panel |
|---|---|---|
| Render / Railway / VPS / Replit / PC | Node 18+, `node server.js` (no npm install) | Full (/admin, data saved in ./data) |
| Cloudflare Pages | Upload folder/zip as-is (uses _worker.js) | Full if you bind a KV namespace named `EDX_KV` (Pages -> Settings -> Bindings -> KV) |
| Vercel / Netlify | Deploy folder | Popup + bell work; no live admin - edit `edx-config.json`, redeploy |

Health check: `/__health`.  Render/Railway: attach a persistent disk and set `DATA_DIR`, else saved data resets on redeploy.

## What users get
Telegram popup (https://t.me/gbzcsyH9ApsxNzk1), Telegram / bell / share / install buttons, "Developer: OP" badge,
notifications (toast + browser notification), announcement banner, promo popup, maintenance screen, offline bar.

## Admin panel  ->  /admin
Dashboard (views, 14-day chart, upstream health) - Notifications (types, pin, schedule, auto-expire, edit, delete) -
Telegram popup + social links + promo popup - banner, maintenance, button toggles, accent colour, custom CSS -
force-reload all users - change password, logout everywhere, login history, activity log - backup / restore.

Login password is stored only as a salted hash. **Change it after first login** (Security tab).
Env `ADMIN_PASSWORD` sets the first password on Node hosts. Login is rate-limited (5 tries / 15 min).
