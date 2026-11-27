// STUDY PREMIUM - Vercel Edge Function (all requests are rewritten here by vercel.json)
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
    // "Study <span ...>Bison</span>" (html) and the same built in JSX (with or without extra props)
    .replace(/Study\s*<span([^>]*)>\s*Bison\s*<\/span>/gi, 'STUDY <span$1>PREMIUM</span>')
    .replace(/"Study\s*",\(0,(\w+)\.jsx\)\("span",\{([^{}]*?)children:"Bison"\}\)/g, '"STUDY ",(0,$1.jsx)("span",{$2children:"PREMIUM"})')
    .replace(/"Study\s*",\s*"Bison"/g, '"STUDY ","PREMIUM"')
    .split('studybison-offline').join('studypremium-offline')
    // plain text: normal / non-breaking / escaped spaces, any case
    .replace(new RegExp('Study' + NB + '*Bison', 'gi'), 'STUDY PREMIUM')
    // standalone "Bison" word replacement - case insensitive
    .replace(/\bBison\b/gi, 'PREMIUM')
    .replace(/\bBISON\b/g, 'PREMIUM')
    // Additional patterns for "STUDY BISON" in all caps
    .replace(/STUDY\s+BISON/gi, 'STUDY PREMIUM')
    .split('/logo-bison.png').join('/logo-edulearnx.png')
    .replace(/\/_next\/image\?url=%2Flogo[-\w]*\.png[^"'\s)]*/g, '/logo-edulearnx.png')
    .split('/logo-64.png').join('/logo-edulearnx.png')
    .replace(/<div id="utk-credit"[\s\S]*?Utkarsh<\/span><\/div><\/div>/g, '')
    .replace(/,\(0,(\w+)\.jsx\)\("div",\{id:"utk-credit"[\s\S]*?children:"Utkarsh"\}\)\]\}\)\}\)/g, '');
  if (s.includes('</head>')) s = s.replace('</head>', '<style>#utk-credit{display:none!important}</style></head>');
  if (/^\s*<!doctype html|^\s*<html/i.test(s) && !s.includes('/edx-extras.js')) s = s.replace('</body>', '<script src="/edx-extras.js" defer></script></body>');
  return s;
}

function jsonRes(o, status) {
  return new Response(JSON.stringify(o), { status: status || 200, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
}
function errPage(msg) {
  return new Response('<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:system-ui,sans-serif;background:#0b0b12;color:#fff;padding:40px"><h2>STUDY PREMIUM</h2><p>' + msg + '<br>Check <a style="color:#7cf" href="/__health">/__health</a>.</p></body>',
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
    return new Response('<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:system-ui,sans-serif;background:#0b0b12;color:#fff;padding:40px"><h2>STUDY PREMIUM Admin</h2><p>Live admin panel is not available on this host (Vercel). Use a Node host (node server.js) or Cloudflare Pages + KV, or edit <b>edx-config.json</b> and redeploy.</p></body>', { status: 200, headers: { 'content-type': 'text/html; charset=utf-8' } });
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
    const up = await fetch(UPSTREAM + pathname + url.search, {
      method: request.method, headers: h, body: hasBody ? await request.arrayBuffer() : undefined, redirect: 'manual',
    });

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
    if (REWRITE_TYPES.test(ct) && up.status !== 304) {
      const text = rebrand((await up.text()).split(UPSTREAM).join(origin));
      return new Response(request.method === 'HEAD' ? null : text, { status: up.status, headers: out });
    }
    return new Response(request.method === 'HEAD' ? null : up.body, { status: up.status, headers: out });
  } catch (err) {
    if (pathname.startsWith('/api/')) return jsonRes({ success: false, error: 'Upstream unreachable' }, 502);
    return errPage('Could not reach ' + UPSTREAM + '.');
  }
}
// ===================== end of shared core =====================

export const config = { runtime: 'edge' };
export default async function proxyHandler(request) {
  const u = new URL(request.url);
  let p = u.searchParams.get('__p') || '/';
  u.searchParams.delete('__p');
  if (!p.startsWith('/')) p = '/' + p;
  const real = u.origin + p + (u.searchParams.toString() ? '?' + u.searchParams.toString() : '');
  return handle(new Request(real, request), { upstream: (typeof process !== 'undefined' && process.env && process.env.UPSTREAM) || undefined });
}
