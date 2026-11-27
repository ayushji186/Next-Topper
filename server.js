// STUDY PREMIUM - Node.js 18+ server (Render / Railway / VPS / Replit / local ...).  Run:  node server.js
// ===================== STUDY PREMIUM - shared core (identical in every platform adapter) =====================
// Everything comes live from the source site; branding is rewritten on the fly.
const DEFAULT_UPSTREAM = 'https://nt-study-bison.space-z.ai';
const STATIC_PREFIXES = ['/_next/static/', '/fontawesome/', '/logo-edulearnx.png', '/logo-bison.png', '/icon-192.png', '/icon-512.png', '/favicon.ico', '/manifest.webmanifest', '/edx-extras.js', '/edx-config.json', '/edx-admin.txt'];
const REWRITE_TYPES = /(text\/html|text\/plain|javascript|text\/x-component|application\/json|mpegurl|dash\+xml|manifest)/i;

// Study Bison -> STUDY PREMIUM, logo swap, and removal of the "Developed by" credit
function rebrand(s) {
  const NB = '(?:\\s|&nbsp;|&#160;|\\\\u00a0|\\u00a0)';
  s = s
    // bison emoji in every spelling (literal, \ud83e\udd AC escape, html entity) + the space before it
    .replace(new RegExp(NB + '*(?:\\u{1F9AC}|\\\\ud83e\\\\udda[cC]|\\\\u\\{1[fF]9[aA][cC]\\}|&#129452;|&#x1[fF]9[aA][cC];)', 'giu'), '')
    // "Study <span ...>Bison</span>" (html, with optional React <!-- --> comment) and the same built in JSX
    .replace(/Study(?:\s|<!--\s*-->)*<span([^>]*)>\s*Bison\s*<\/span>/gi, 'Shyama')
    .replace(/"Study\s*",(?:"\s*",)?\(0,(\w+)\.jsx\)\("span",\{([^{}]*?)children:"Bison"\}\)/gi, '"Shyama"')
    .replace(/"Study\s*",(?:"\s*",)?\s*"Bison"/gi, '"Shyama"')
    .split('studybison-offline').join('shyama-offline')
    // plain text: normal / non-breaking / escaped spaces, any case
    .replace(new RegExp('Study' + NB + '*Bison', 'gi'), 'Shyama')
    // standalone "Bison" word replacement - case insensitive
    .replace(/\bBison\b/gi, 'Shyama')
    .replace(/\bBISON\b/g, 'Shyama')
    // Additional patterns for "STUDY BISON" / "STUDY PREMIUM"
    .replace(/STUDY\s+BISON/gi, 'Shyama')
    .replace(/STUDY\s+PREMIUM/gi, 'Shyama')
    .split('/logo-bison.png').join('/logo-edulearnx.png')
    .replace(/\/_next\/image\?url=%2Flogo[-\w]*\.png[^"'\s)]*/g, '/logo-edulearnx.png')
    .split('/logo-64.png').join('/logo-edulearnx.png')
    .replace(/\/icon\.png(?:\?[^"'\s)\\]*)?/g, '/icon-192.png')
    .replace(/\/apple-icon\.png(?:\?[^"'\s)\\]*)?/g, '/icon-192.png')
    .replace(/<div id="utk-credit"[\s\S]*?Utkarsh<\/span><\/div><\/div>/g, '')
    .replace(/,\(0,(\w+)\.jsx\)\("div",\{id:"utk-credit"[\s\S]*?children:"Utkarsh"\}\)\]\}\)\}\)/g, '')
    .split('D=I.slice(0,m)').join('D=I')
    .split('m<I.length&&').join('!1&&')
    .split('new hF({maxBufferLength:45,enableWorker:!0})').join('new hF({startLevel:0,capLevelToPlayerSize:!0,maxBufferLength:20,maxMaxBufferLength:40,backBufferLength:15,enableWorker:!1,abrEwmaDefaultEstimate:5e5,abrBandWidthFactor:.7,abrBandWidthUpFactor:.5,fragLoadingTimeOut:3e4,manifestLoadingTimeOut:2e4,levelLoadingTimeOut:2e4,fragLoadingMaxRetry:10,manifestLoadingMaxRetry:6,levelLoadingMaxRetry:6,nudgeMaxRetry:10,nudgeOffset:.2})')
    .split('Search batches...').join('Search batches')
    .split("Let's Study →").join("Let's study")
    .split('+ ENROLL').join('Enroll')
    .split('✓ ENROLLED').join('Enrolled');
  const UNSLOP_CSS = [
    '#utk-credit,footer,.aurora-field,header button[aria-label="View enrolled batches"],header a[aria-label="Join our Telegram channel"],header a[href*="t.me/"],button[title="Share on WhatsApp"],button[aria-label*="on WhatsApp"],article .relative>span.right-3.top-3{display:none!important}',
    ':root{--background:#141415;--foreground:#ededed}',
    'html,body,header,main,button,input,textarea,select{font-family:"Plus Jakarta Sans",system-ui,-apple-system,sans-serif!important}',
    'html,body{background:#141415!important;color:#ededed!important;font-variant-numeric:tabular-nums}',
    '.nav-glass{background:#0f0f10!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;border-bottom:1px solid rgba(237,237,237,0.08)!important;box-shadow:none!important}',
    'header span.bg-gradient-to-r{background:none!important;-webkit-background-clip:border-box!important;color:#e5a93c!important}',
    '.glass,.glass-card{background:#19191b!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;border:1px solid rgba(237,237,237,0.08)!important;box-shadow:none!important;border-radius:12px!important;transition:border-color 150ms cubic-bezier(0.22,1,0.36,1),background-color 150ms cubic-bezier(0.22,1,0.36,1)!important}',
    '.glass-card:before,.sheen:after{display:none!important}',
    '.glass-card:hover{transform:none!important;border-color:rgba(237,237,237,0.18)!important;box-shadow:none!important}',
    'article.glass-card img{opacity:1!important;transform:none!important;transition:none!important}',
    'article.glass-card h3{font-weight:500!important;color:#ededed!important;line-height:1.4!important}',
    'article .relative>span.left-3.top-3{background:#141415!important;border:1px solid rgba(237,237,237,0.12)!important;color:#ededed!important;border-radius:6px!important;font-size:11px!important;font-weight:500!important;text-transform:none!important;letter-spacing:0!important;backdrop-filter:none!important}',
    '.glass-btn{background:#232325!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;border:1px solid rgba(237,237,237,0.1)!important;border-radius:8px!important;color:#ededed!important;font-size:13px!important;font-weight:500!important;text-transform:none!important;letter-spacing:0!important;box-shadow:none!important;transition:background-color 150ms cubic-bezier(0.22,1,0.36,1),border-color 150ms cubic-bezier(0.22,1,0.36,1),transform 120ms cubic-bezier(0.22,1,0.36,1)!important}',
    '.glass-btn:hover{background:#2c2c2f!important;border-color:rgba(237,237,237,0.18)!important}',
    '.glass-btn:active{transform:scale(0.98)!important}',
    '.glass-btn[aria-label="Unenroll from batch"]{background:rgba(76,195,138,0.12)!important;border-color:rgba(76,195,138,0.28)!important;color:#4cc38a!important}',
    '.glass-btn-amber{background:#e5a93c!important;border-color:#e5a93c!important;color:#141415!important;font-weight:600!important}',
    '.glass-btn-amber:hover{background:#ebb756!important;border-color:#ebb756!important}',
    '.pop-in{animation:none!important}',
    '@media (min-width:768px) and (max-width:1023px){.rise-in>div:first-child{flex-direction:column!important;align-items:stretch!important}.rise-in>div:first-child>div:last-child{width:100%!important}}'
  ].join('');
  if (s.includes('</head>')) s = s.replace('</head>', '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600&display=swap" rel="stylesheet"><style>' + UNSLOP_CSS + '</style></head>');
  if (/^\s*<!doctype html|^\s*<html/i.test(s) && !s.includes('/edx-extras.js')) s = s.replace('</body>', '<script src="/edx-extras.js" defer></script></body>');
  return s;
}

function jsonRes(o, status) {
  return new Response(JSON.stringify(o), { status: status || 200, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
}
function errPage(msg) {
  return new Response('<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:system-ui,sans-serif;background:#141415;color:#ededed;padding:40px"><h2>Shyama</h2><p>' + msg + '<br>Check <a style="color:#e5a93c" href="/__health">/__health</a>.</p></body>',
    { status: 502, headers: { 'content-type': 'text/html; charset=utf-8' } });
}
function setCookies(h) {
  if (typeof h.getSetCookie === 'function') return h.getSetCookie();
  const v = h.get('set-cookie'); return v ? [v] : [];
}

// ctx = { upstream, getStatic(request) -> Response|null }
async function handle(request, ctx) {
  const UPSTREAM = String(ctx.upstream || DEFAULT_UPSTREAM).replace(/\/+$/, '');
  const url = new URL(request.url);
  const pathname = url.pathname;
  const origin = url.origin;

  if (pathname === '/__ping') {
    return jsonRes({ ok: true, ts: Date.now() });
  }

  if (pathname === '/__health') {
    const t = Date.now();
    try { const r = await fetch(UPSTREAM + '/', { redirect: 'manual' }); return jsonRes({ upstream: UPSTREAM, status: r.status, ms: Date.now() - t }); }
    catch (e) { return jsonRes({ upstream: UPSTREAM, error: String(e) }); }
  }

  if ((pathname === '/admin' || pathname === '/admin/') && ctx.getStatic) {
    try {
      const a = await ctx.getStatic(new Request(origin + '/edx-admin.txt'));
      if (a && a.status === 200) return new Response(await a.text(), { status: 200, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
    } catch (_) {}
  }

  if ((pathname === '/admin' || pathname === '/admin/') && !ctx.getStatic) {
    return new Response('<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:system-ui,sans-serif;background:#141415;color:#ededed;padding:40px"><h2>Shyama Admin</h2><p>Live admin panel is not available on this host (Vercel). Use a Node host (node server.js) or Cloudflare Pages + KV, or edit <b>edx-config.json</b> and redeploy.</p></body>', { status: 200, headers: { 'content-type': 'text/html; charset=utf-8' } });
  }

  // Next.js image optimizer for the site logo -> serve our own logo (upstream cannot optimise our file)
  if (pathname === '/_next/image' && /^\/logo/.test(url.searchParams.get('url') || '') && ctx.getStatic) {
    try { const a = await ctx.getStatic(new Request(origin + '/logo-edulearnx.png')); if (a && a.status === 200) return a; } catch (_) {}
  }

  // 1) our own static files (logo, icons, patched chunks). JS/manifest always rebranded + never cached stale.
  if ((request.method === 'GET' || request.method === 'HEAD') && ctx.getStatic && STATIC_PREFIXES.some((p) => pathname.startsWith(p))) {
    try {
      const a = await ctx.getStatic(request);
      if (a && a.status === 200 && !/text\/html/i.test(a.headers.get('content-type') || '')) {
        if (/\.(js|webmanifest)$/.test(pathname)) {
          const h2 = new Headers(a.headers); h2.delete('content-length'); h2.delete('content-encoding'); h2.set('cache-control', 'no-cache');
          return new Response(request.method === 'HEAD' ? null : rebrand(await a.text()), { status: 200, headers: h2 });
        }
        return a;
      }
    } catch (_) {}
  }

  // 2) everything else live from the source site
  try {
    const h = new Headers(request.headers);
    for (const k of Array.from(h.keys())) {
      if (k.startsWith('cf-') || k.startsWith('x-forwarded') || k.startsWith('x-vercel') || k.startsWith('x-nf-') || k.startsWith('x-real') || k === 'host' || k === 'connection' || k === 'content-length') h.delete(k);
    }
    h.set('origin', UPSTREAM);
    h.set('referer', UPSTREAM + '/');
    const hasBody = request.method !== 'GET' && request.method !== 'HEAD';
    const bodyBuf = hasBody ? await request.arrayBuffer() : undefined;
    const maxTries = hasBody ? 1 : 3;
    let up;
    for (let attempt = 1; attempt <= maxTries; attempt++) {
      try {
        up = await fetch(UPSTREAM + pathname + url.search, {
          method: request.method,
          headers: h,
          body: bodyBuf,
          redirect: 'manual',
          signal: AbortSignal.timeout(25000),
        });
        if (attempt < maxTries && (up.status === 502 || up.status === 503 || up.status === 504)) {
          await new Promise((r) => setTimeout(r, 250 * attempt));
          continue;
        }
        break;
      } catch (e) {
        if (attempt === maxTries) throw e;
        await new Promise((r) => setTimeout(r, 250 * attempt));
      }
    }

    if (up.status >= 520 && up.status <= 530) {
      if (pathname.startsWith('/api/')) return jsonRes({ success: false, error: 'Source site is down (' + up.status + ')' }, 502);
      return errPage('The source site <b>' + UPSTREAM + '</b> is down right now (error ' + up.status + '). Try again later.');
    }

    const out = new Headers();
    up.headers.forEach((v, k) => {
      if (['set-cookie', 'content-security-policy', 'strict-transport-security', 'access-control-allow-origin',
           'content-length', 'connection', 'transfer-encoding', 'content-encoding'].includes(k)) return;
      out.set(k, v);
    });
    const loc = out.get('location');
    if (loc) out.set('location', loc.split(UPSTREAM).join(''));
    for (const c of setCookies(up.headers)) {
      out.append('set-cookie', c.replace(/;\s*Domain=[^;]*/i, '').replace(/;\s*SameSite=None/i, '; SameSite=Lax'));
    }

    const ct = up.headers.get('content-type') || '';
    const isStreamOrApi = /(mpegurl|dash\+xml)/i.test(ct) || pathname.startsWith('/api/');
    if (REWRITE_TYPES.test(ct) && up.status !== 304) {
      if (/javascript|html/i.test(ct)) out.set('cache-control', 'no-cache');
      const raw = (await up.text()).split(UPSTREAM).join(origin);
      const text = isStreamOrApi ? raw : rebrand(raw);
      return new Response(request.method === 'HEAD' ? null : text, { status: up.status, headers: out });
    }
    const cl = up.headers.get('content-length');
    if (cl && !up.headers.get('content-encoding')) out.set('content-length', cl);
    return new Response(request.method === 'HEAD' ? null : up.body, { status: up.status, headers: out });
  } catch (err) {
    if (pathname.startsWith('/api/')) return jsonRes({ success: false, error: 'Upstream unreachable' }, 502);
    return errPage('Could not reach ' + UPSTREAM + '.');
  }
}
// ===================== end of shared core =====================

const http = require('http');
const fs = require('fs');
const path = require('path');
const { Readable } = require('stream');
if (!globalThis.crypto) globalThis.crypto = require('crypto').webcrypto;
const PORT = Number(process.env.PORT || 3000);
const ROOT = __dirname;
const MIME = { '.js': 'application/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain; charset=utf-8',
  '.png': 'image/png', '.ico': 'image/x-icon', '.svg': 'image/svg+xml', '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.map': 'application/json' };

async function nodeStatic(request) {
  const p = decodeURIComponent(new URL(request.url).pathname);
  const f = path.normalize(path.join(ROOT, p));
  if (!f.startsWith(ROOT + path.sep)) return null;
  try {
    if (!fs.statSync(f).isFile()) return null;
    return new Response(fs.readFileSync(f), { status: 200, headers: { 'content-type': MIME[path.extname(f).toLowerCase()] || 'application/octet-stream', 'cache-control': 'public, max-age=3600' } });
  } catch (_) { return null; }
}

// ===================== STUDY PREMIUM - admin core (shared: Node file store / Cloudflare KV store) =====================
const EDX_DEFAULT_PW = '922352cfc78669cf$cf390632746ebc2924c9607dd4f32cdeeefdb6dd91c51077989d0f23f5806298'; // PBKDF2 hash only, never the plain password. Change it in /admin -> Security.
const _te = new TextEncoder();
const _hx = (b) => Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, '0')).join('');
const _rnd = (n) => _hx(crypto.getRandomValues(new Uint8Array(n)));
const _same = (a, b) => { a = String(a); b = String(b); if (a.length !== b.length) return false; let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; };
async function _pbk(pw, salt) {
  const k = await crypto.subtle.importKey('raw', _te.encode(pw), 'PBKDF2', false, ['deriveBits']);
  return _hx(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: _te.encode(salt), iterations: 10000, hash: 'SHA-256' }, k, 256));
}
async function edxMakeHash(pw) { const s = _rnd(8); return s + '$' + (await _pbk(pw, s)); }
async function edxCheckHash(pw, h) { const i = String(h).indexOf('$'); return i > 0 && _same(await _pbk(pw, h.slice(0, i)), h.slice(i + 1)); }
async function _hmac(secret, msg) {
  const k = await crypto.subtle.importKey('raw', _te.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return _hx(await crypto.subtle.sign('HMAC', k, _te.encode(msg)));
}
async function _sha(s) { return _hx(await crypto.subtle.digest('SHA-256', _te.encode(s))); }

const S = (v, n) => String(v == null ? '' : v).slice(0, n);
const U = (v) => (/^https?:\/\//i.test(String(v || '').trim()) ? S(String(v).trim(), 400) : '');
const COL = (v, d) => (/^#[0-9a-f]{6}$/i.test(String(v || '')) ? v : d);
const NUM = (v, lo, hi, d) => { v = Number(v); return isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d; };
const TYPES = ['info', 'success', 'warning', 'urgent'];

function edxDefaults() {
  return { developer: 'Shobhit',
    telegram: { enabled: false, url: 'https://t.me/edulearnx', title: 'Join Shyama on Telegram', text: 'Latest batches, notes, updates aur offers sabse pehle Telegram channel par milenge. Abhi join karo!', btnText: 'Join Telegram Channel', intervalHours: 6, delaySec: 3 },
    social: [], promo: { enabled: false, id: '', title: '', text: '', btnText: 'Open', url: '' },
    announcement: { enabled: false, text: '', color: '#6d28d9', link: '' },
    maintenance: { enabled: false, message: 'App maintenance mode me hai. Thodi der baad aao.' },
    features: { tgButton: true, bell: true, share: true, install: true, offlineBar: true },
    accent: '#7c3aed', customCss: '', reloadToken: 0, notifications: [] };
}
function cleanNotif(n, old) {
  return { id: old && /^[0-9a-f]{10}$/.test(old.id) ? old.id : _rnd(5), ts: (old && old.ts) || Date.now(), title: S(n.title, 120), message: S(n.message, 600), link: U(n.link),
    type: TYPES.includes(n.type) ? n.type : 'info', pinned: !!n.pinned, publishAt: NUM(n.publishAt, 0, 4e12, 0), expiresAt: NUM(n.expiresAt, 0, 4e12, 0) };
}
function cleanSettings(b, old) {
  const d = edxDefaults(), t = b.telegram || {}, a = b.announcement || {}, m = b.maintenance || {}, f = b.features || {}, pr = b.promo || {};
  const c = { developer: 'Shobhit', notifications: old.notifications || [], reloadToken: old.reloadToken || 0 };
  c.telegram = { enabled: !!t.enabled, url: U(t.url) || d.telegram.url, title: S(t.title, 120), text: S(t.text, 500), btnText: S(t.btnText, 40) || d.telegram.btnText, intervalHours: NUM(t.intervalHours, 0, 720, 6), delaySec: NUM(t.delaySec, 0, 120, 3) };
  c.social = (Array.isArray(b.social) ? b.social : []).slice(0, 6).map((x) => ({ label: S(x && x.label, 30), url: U(x && x.url) })).filter((x) => x.label && x.url);
  const np = { enabled: !!pr.enabled, title: S(pr.title, 120), text: S(pr.text, 500), btnText: S(pr.btnText, 40) || 'Open', url: U(pr.url) };
  const op = old.promo || {}; np.id = op.id && ['title', 'text', 'btnText', 'url'].every((k) => op[k] === np[k]) ? op.id : _rnd(4);
  c.promo = np;
  c.announcement = { enabled: !!a.enabled, text: S(a.text, 300), color: COL(a.color, '#6d28d9'), link: U(a.link) };
  c.maintenance = { enabled: !!m.enabled, message: S(m.message, 300) };
  c.features = {}; Object.keys(d.features).forEach((k) => { c.features[k] = f[k] === undefined ? true : !!f[k]; });
  c.accent = COL(b.accent, '#7c3aed'); c.customCss = S(b.customCss, 5000).replace(/<\/?style/gi, '');
  return c;
}
function edxPublic(cfg) {
  const now = Date.now(), c = Object.assign({}, cfg);
  c.notifications = (cfg.notifications || []).filter((n) => (n.publishAt || n.ts) <= now && (!n.expiresAt || n.expiresAt > now));
  return c;
}
function edxLoad(db, base) {
  db.config = Object.assign(edxDefaults(), base || {}, db.config || {}); db.config.developer = 'Shobhit';
  if (!Array.isArray(db.config.notifications)) db.config.notifications = [];
  db.days = db.days || {}; db.audit = db.audit || []; db.logins = db.logins || [];
  return db;
}
const _fails = {};
// ctx = { db (loaded), save(db) -> bool, ip, hits(bool), persistent(bool), host }
async function edxHandle(req, ctx) {
  const url = new URL(req.url), p = url.pathname, db = ctx.db;
  const json = (o, c, h) => new Response(JSON.stringify(o), { status: c || 200, headers: Object.assign({ 'content-type': 'application/json', 'cache-control': 'no-store' }, h || {}) });
  if (p === '/edx-config.json') return json(edxPublic(db.config), 200, { 'cache-control': 'public, max-age=15' });
  try {
    let b = {};
    if (req.method !== 'GET' && req.method !== 'HEAD') { try { b = JSON.parse((await req.text()).slice(0, 400000) || '{}'); } catch (_) {} }
    const day = new Date().toISOString().slice(0, 10), ip = ctx.ip || 'x';
    if (p === '/edx-api/hit' && req.method === 'POST') {
      if (!ctx.hits) return json({ ok: 1 });
      const d = db.days[day] || (db.days[day] = { views: 0, u: [] }), h = (await _sha(ip + (req.headers.get('user-agent') || ''))).slice(0, 12);
      d.views++; if (!d.u.includes(h) && d.u.length < 20000) d.u.push(h);
      Object.keys(db.days).sort().slice(0, -30).forEach((k) => delete db.days[k]);
      await ctx.save(db); return json({ ok: 1 });
    }
    if (p === '/edx-api/login' && req.method === 'POST') {
      const f = _fails[ip] || { n: 0, t: Date.now() };
      if (Date.now() - f.t > 15 * 60e3) { f.n = 0; f.t = Date.now(); }
      if (f.n >= 5) return json({ error: 'Bahut zyada galat try. 15 min baad aao.' }, 429);
      const ok = await edxCheckHash(String(b.password || ''), db.pwHash);
      const mask = ip.includes(':') ? ip.split(':').slice(0, 3).join(':') + ':*' : ip.split('.').slice(0, 3).join('.') + '.*';
      db.logins.unshift({ ts: Date.now(), ip: mask, ok, ua: S(req.headers.get('user-agent'), 60) }); db.logins = db.logins.slice(0, 30);
      if (!ok) { f.n++; _fails[ip] = f; await ctx.save(db); return json({ error: 'Wrong password (' + (5 - f.n) + ' try baaki)' }, 401); }
      delete _fails[ip]; await ctx.save(db);
      const exp = Date.now() + 12 * 3600e3; return json({ token: exp + '.' + (await _hmac(db.secret, String(exp))) });
    }
    const tk = (req.headers.get('authorization') || '').replace(/^Bearer /, '').split('.');
    if (!tk[0] || !tk[1] || Number(tk[0]) < Date.now() || !_same(await _hmac(db.secret, tk[0]), tk[1])) return json({ error: 'Unauthorized' }, 401);

    const audit = (a) => { db.audit.unshift({ ts: Date.now(), a }); db.audit = db.audit.slice(0, 60); };
    const commit = async () => { if (!(await ctx.save(db))) return json({ error: 'Save ke liye storage nahi hai. Cloudflare par KV namespace EDX_KV bind karo (README).' }, 501); return json({ ok: 1 }); };

    if (p === '/edx-api/admin/data') {
      const days = []; for (let i = 13; i >= 0; i--) { const k = new Date(Date.now() - i * 864e5).toISOString().slice(0, 10), d = db.days[k]; days.push({ d: k.slice(5), v: d ? d.views : 0, u: d ? d.u.length : 0 }); }
      const t = db.days[day];
      return json({ config: db.config, publicCount: edxPublic(db.config).notifications.length, stats: { enabled: !!ctx.hits, today: t ? t.views : 0, uniqueToday: t ? t.u.length : 0, total: Object.values(db.days).reduce((a, x) => a + x.views, 0), days },
        audit: db.audit, logins: db.logins, persistent: !!ctx.persistent, host: ctx.host, serverTime: Date.now() });
    }
    if (p === '/edx-api/admin/config' && req.method === 'POST') { db.config = cleanSettings(b, db.config); audit('Settings save kiye'); return commit(); }
    if (p === '/edx-api/admin/notify' && req.method === 'POST') {
      if (!S(b.title, 1) || !S(b.message, 1)) return json({ error: 'Title aur message zaroori hai' }, 400);
      const n = cleanNotif(b); db.config.notifications.push(n); db.config.notifications = db.config.notifications.slice(-100); audit('Notification: ' + n.title); return commit();
    }
    if (p.startsWith('/edx-api/admin/notify/') && req.method === 'PUT') {
      const id = p.split('/').pop(), i = db.config.notifications.findIndex((x) => x.id === id); if (i < 0) return json({ error: 'Not found' }, 404);
      db.config.notifications[i] = cleanNotif(b, db.config.notifications[i]); audit('Notification edit: ' + b.title); return commit();
    }
    if (p.startsWith('/edx-api/admin/notify/') && req.method === 'DELETE') { const id = p.split('/').pop(); db.config.notifications = db.config.notifications.filter((x) => x.id !== id); audit('Notification delete'); return commit(); }
    if (p === '/edx-api/admin/notify' && req.method === 'DELETE') { db.config.notifications = []; audit('Saari notifications clear'); return commit(); }
    if (p === '/edx-api/admin/reload' && req.method === 'POST') { db.config.reloadToken = Date.now(); audit('Force reload (sab users)'); return commit(); }
    if (p === '/edx-api/admin/password' && req.method === 'POST') {
      if (!(await edxCheckHash(String(b.old || ''), db.pwHash))) return json({ error: 'Current password galat hai' }, 403);
      if (String(b.new || '').length < 8) return json({ error: 'Naya password min 8 characters' }, 400);
      db.pwHash = await edxMakeHash(String(b.new)); db.secret = _rnd(24); audit('Password change'); return commit();
    }
    if (p === '/edx-api/admin/logout-all' && req.method === 'POST') { db.secret = _rnd(24); audit('Sab sessions logout'); return commit(); }
    if (p === '/edx-api/admin/import' && req.method === 'POST') {
      const c = cleanSettings(b, db.config); c.notifications = (Array.isArray(b.notifications) ? b.notifications : []).slice(-100).map((n) => cleanNotif(n, n)); db.config = c; audit('Backup import'); return commit();
    }
    return json({ error: 'Not found' }, 404);
  } catch (e) { return json({ error: 'Server error' }, 500); }
}
// ===================== end admin core =====================

// ---- Node file store (data/edx-data.json; set DATA_DIR to a persistent disk on Render/Railway) ----
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'edx-data.json');
let DB, _t;
async function initDB() {
  let base = {}, saved = {};
  try { base = JSON.parse(fs.readFileSync(path.join(ROOT, 'edx-config.json'), 'utf8')); } catch (_) {}
  try { saved = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); } catch (_) {}
  DB = edxLoad(saved, base);
  DB.pwHash = saved.pwHash || (process.env.ADMIN_PASSWORD ? await edxMakeHash(process.env.ADMIN_PASSWORD) : EDX_DEFAULT_PW);
  DB.secret = saved.secret || _rnd(24);
}
function flush() { try { fs.mkdirSync(DATA_DIR, { recursive: true }); fs.writeFileSync(DATA_FILE + '.tmp', JSON.stringify(DB)); fs.renameSync(DATA_FILE + '.tmp', DATA_FILE); } catch (e) { console.error('[save failed]', e.message); } }
async function saveDB() { clearTimeout(_t); _t = setTimeout(flush, 600); return true; }
process.on('SIGTERM', () => { flush(); process.exit(0); });
process.on('SIGINT', () => { flush(); process.exit(0); });

const server = http.createServer(async (req, res) => {
  try {
    const proto = req.headers['x-forwarded-proto'] || 'http';
    const hdrs = {};
    for (const [k, v] of Object.entries(req.headers)) if (!['host', 'connection', 'content-length', 'transfer-encoding'].includes(k)) hdrs[k] = v;
    let body;
    if (!['GET', 'HEAD'].includes(req.method)) { const c = []; for await (const x of req) c.push(x); body = Buffer.concat(c); }
    const request = new Request(proto + '://' + req.headers.host + req.url, { method: req.method, headers: hdrs, body });
    if (!selfPingUrl && req.headers.host && !/^(localhost|127\.0\.0\.1)(:|$)/i.test(req.headers.host)) {
      selfPingUrl = proto + '://' + req.headers.host;
    }
    const pn = new URL(request.url).pathname;
    let r;
    if (pn.startsWith('/edx-api/') || pn === '/edx-config.json') {
      const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
      r = await edxHandle(request, { db: DB, save: saveDB, ip, hits: true, persistent: true, host: 'Node' });
    } else {
      r = await handle(request, { upstream: process.env.UPSTREAM, getStatic: nodeStatic });
    }
    const out = {};
    r.headers.forEach((v, k) => { if (k !== 'set-cookie') out[k] = v; });
    const sc = setCookies(r.headers);
    if (sc.length) out['set-cookie'] = sc;
    if (proto !== 'https') for (let i = 0; i < sc.length; i++) sc[i] = sc[i].replace(/;\s*Secure/i, '');
    res.writeHead(r.status, out);
    if (!r.body || req.method === 'HEAD') return res.end();
    const s = Readable.fromWeb(r.body);
    s.on('error', () => res.destroy());
    res.on('close', () => s.destroy());
    s.pipe(res);
  } catch (e) {
    console.error('[error]', req.method, req.url, e.message);
    if (!res.headersSent) res.writeHead(502, { 'content-type': 'text/plain' });
    res.end('Bad gateway');
  }
});
let selfPingUrl = String(process.env.SELF_PING_URL || process.env.RENDER_EXTERNAL_URL || '').replace(/\/+$/, '');
const SELF_PING_MS = 10 * 60 * 1000;
function startSelfPing() {
  setInterval(async () => {
    if (!selfPingUrl) return;
    try { await fetch(selfPingUrl + '/__ping', { method: 'GET', cache: 'no-store' }); }
    catch (e) { console.error('[self-ping failed]', e.message); }
  }, SELF_PING_MS).unref();
}

initDB().then(() => server.listen(PORT, () => {
  console.log('Shyama on http://localhost:' + PORT + '  ->  ' + (process.env.UPSTREAM || DEFAULT_UPSTREAM) + '   admin: /admin');
  startSelfPing();
}));
