/* STUDY PREMIUM - extras: announcements, notifications, maintenance, offline bar, brand safety net */
(function () {
  if (window.__edx) return; window.__edx = 1;
  var LS = window.localStorage, CFG = null, TYPE = { info: '#e5a93c', success: '#4cc38a', warning: '#e5a93c', urgent: '#e5484d' };
  var $ = function (t, a, h) { var e = document.createElement(t); for (var k in (a || {})) e.setAttribute(k, a[k]); if (h) e.innerHTML = h; return e; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var safeUrl = function (u) { return /^https?:\/\//i.test(u || '') ? u : '#'; };
  var get = function (k, d) { try { var v = LS.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  var set = function (k, v) { try { LS.setItem(k, JSON.stringify(v)); } catch (e) {} };

  var ICO = {
    send: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13"/><path d="M22 2L15 22L11 13L2 9L22 2Z"/></svg>',
    bell: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    gift: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>',
    wrench: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>'
  };

  var css = '#edx{--a:#e5a93c}#edx *{box-sizing:border-box;font-family:"Plus Jakarta Sans",system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-variant-numeric:tabular-nums}' +
    '#edx-bar{position:fixed;top:0;left:0;right:0;z-index:99990;background:#19191b;border-bottom:1px solid rgba(237,237,237,0.08);color:#ededed;text-align:center;padding:8px 40px 8px 16px;font-size:13px;font-weight:500}' +
    '#edx-bar a{color:#e5a93c;text-decoration:underline;margin-left:8px}#edx-bar button{position:absolute;right:12px;top:4px;background:none;border:0;color:#a1a1a6;font-size:18px;cursor:pointer;line-height:1;padding:4px}' +
    '#edx-off{position:fixed;bottom:0;left:0;right:0;z-index:99995;background:#e5484d;color:#fff;text-align:center;padding:8px 16px;font-size:13px;font-weight:500;display:none}' +
    '#edx-fab{display:none!important}' +
    '.edx-ov{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:16px}' +
    '.edx-card{background:#19191b;color:#ededed;border-radius:12px;max-width:384px;width:100%;padding:24px;text-align:center;border:1px solid rgba(237,237,237,0.08);animation:edxpop 200ms cubic-bezier(0.22,1,0.36,1)}' +
    '@keyframes edxpop{from{transform:translateY(8px);opacity:0}to{transform:none;opacity:1}}' +
    '.edx-card h3{margin:12px 0 8px;font-size:18px;font-weight:500;color:#ededed}.edx-card p{margin:0 0 20px;color:#a1a1a6;font-size:14px;line-height:1.5;white-space:pre-line}' +
    '.edx-ico{width:44px;height:44px;border-radius:10px;background:#232325;border:1px solid rgba(237,237,237,0.08);color:#e5a93c;margin:0 auto;display:flex;align-items:center;justify-content:center}' +
    '.edx-b1{display:block;background:#e5a93c;color:#141415;padding:12px 16px;border-radius:8px;font-weight:600;text-decoration:none;margin-bottom:8px;border:0;width:100%;font-size:14px;cursor:pointer;transition:background-color 150ms cubic-bezier(0.22,1,0.36,1),transform 120ms cubic-bezier(0.22,1,0.36,1)}' +
    '.edx-b1:hover{background:#ebb756}.edx-b1:active{transform:scale(0.98)}' +
    '.edx-soc{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-bottom:8px}.edx-soc a{background:#232325;border:1px solid rgba(237,237,237,0.08);color:#ededed;border-radius:8px;padding:6px 12px;font-size:12px;text-decoration:none}' +
    '.edx-b2{background:none;border:0;color:#85858b;font-size:13px;cursor:pointer;padding:8px 12px;border-radius:8px;transition:color 150ms cubic-bezier(0.22,1,0.36,1)}.edx-b2:hover{color:#ededed}' +
    '#edx-panel{position:fixed;right:16px;bottom:80px;width:min(340px,calc(100vw - 32px));max-height:60vh;z-index:99985;background:#19191b;color:#ededed;border:1px solid rgba(237,237,237,0.08);border-radius:12px;display:none;flex-direction:column;overflow:hidden}' +
    '#edx-panel header{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;font-weight:500;font-size:14px;border-bottom:1px solid rgba(237,237,237,0.08)}#edx-panel header span{display:flex;align-items:center;gap:8px}#edx-panel header button{background:none;border:0;color:#e5a93c;font-size:12px;font-weight:500;cursor:pointer}' +
    '#edx-list{overflow:auto}.edx-n{padding:12px 16px;border-bottom:1px solid rgba(237,237,237,0.06);border-left:2px solid #e5a93c;font-size:13px;color:#a1a1a6}.edx-n.new{background:#232325}' +
    '.edx-n b{display:block;font-size:14px;font-weight:500;color:#ededed;margin-bottom:4px}.edx-n small{color:#85858b}.edx-n a{color:#e5a93c}' +
    '#edx-toast{position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:99996;background:#232325;border:1px solid rgba(237,237,237,0.12);color:#ededed;padding:12px 16px;border-radius:8px;font-size:13px;max-width:92vw;display:none;cursor:pointer}';
  var st = $('style'); st.textContent = css; document.head.appendChild(st);
  var cst = $('style', { id: 'edx-css' }); document.head.appendChild(cst);
  var root = $('div', { id: 'edx' }); document.body.appendChild(root);

  var off = $('div', { id: 'edx-off' }, 'You are offline. Check your internet connection.'); root.appendChild(off);
  var upd = function () { off.style.display = (!navigator.onLine && (!CFG || !CFG.features || CFG.features.offlineBar !== false)) ? 'block' : 'none'; };
  addEventListener('online', upd); addEventListener('offline', upd); upd();

  var fab = $('div', { id: 'edx-fab' });
  var tg = $('a', { id: 'edx-tg', target: '_blank', rel: 'noopener', title: 'Telegram', href: 'https://t.me/gbzcsyH9ApsxNzk1' }, ICO.send);
  var bell = $('button', { id: 'edx-bell', title: 'Notifications' }, ICO.bell + '<span id="edx-badge"></span>');
  var share = $('button', { id: 'edx-share', title: 'Share' }, 'Share');
  var inst = $('button', { id: 'edx-inst', title: 'Install app' }, 'Install');
  [inst, share, tg, bell].forEach(function (b) { fab.appendChild(b); }); root.appendChild(fab);

  share.onclick = function () {
    var d = { title: 'Shyama', text: 'Shyama', url: location.origin };
    if (navigator.share) navigator.share(d).catch(function () {});
    else { try { navigator.clipboard.writeText(d.url); toast('Link copied'); } catch (e) { prompt('Copy:', d.url); } }
  };
  var dp; addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); dp = e; applyFeatures(); });
  inst.onclick = function () { if (dp) { dp.prompt(); dp = null; applyFeatures(); } };

  var tEl = $('div', { id: 'edx-toast' }); root.appendChild(tEl); var tt;
  function toast(m, fn) { tEl.textContent = m; tEl.style.display = 'block'; tEl.onclick = function () { tEl.style.display = 'none'; fn && fn(); }; clearTimeout(tt); tt = setTimeout(function () { tEl.style.display = 'none'; }, 6000); }

  var panel = $('div', { id: 'edx-panel' }, '<header><span>' + ICO.bell + 'Notifications</span><button id="edx-readall">Mark all read</button></header><div id="edx-list"></div>');
  root.appendChild(panel);
  bell.onclick = function () { var o = panel.style.display === 'flex'; panel.style.display = o ? 'none' : 'flex'; if (!o) render(true); };
  panel.querySelector('#edx-readall').onclick = function () { markRead(); render(); };
  var list = function () { return ((CFG && CFG.notifications) || []).slice().sort(function (a, b) { return (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || b.ts - a.ts; }); };
  function seenIds() { return get('edx_seen', []); }
  function markRead() { set('edx_seen', list().map(function (n) { return n.id; })); badge(); }
  function badge() {
    var s = seenIds(), n = list().filter(function (x) { return s.indexOf(x.id) < 0; }).length, b = document.getElementById('edx-badge');
    if (b) { b.textContent = n > 9 ? '9+' : n; b.style.display = n ? 'flex' : 'none'; }
  }
  function render(readAfter) {
    var s = seenIds(), l = panel.querySelector('#edx-list'), ns = list();
    l.innerHTML = ns.length ? ns.map(function (n) {
      return '<div class="edx-n' + (s.indexOf(n.id) < 0 ? ' new' : '') + '" style="border-left-color:' + (TYPE[n.type] || TYPE.info) + '"><b>' + (n.pinned ? 'Pinned · ' : '') + esc(n.title) + '</b>' + esc(n.message) +
        (n.link ? ' <a href="' + esc(safeUrl(n.link)) + '" target="_blank" rel="noopener">Open</a>' : '') + '<br><small>' + new Date(n.publishAt || n.ts).toLocaleString() + '</small></div>';
    }).join('') : '<div class="edx-n">No notifications yet.</div>';
    if (readAfter) setTimeout(markRead, 1500);
  }

  function popup(html, onClose) {
    var ov = $('div', { class: 'edx-ov' }, '<div class="edx-card">' + html + '</div>');
    var close = function () { ov.remove(); onClose && onClose(); };
    var x = ov.querySelector('.edx-b2'); if (x) x.onclick = close;
    ov.querySelectorAll('button.edx-b1').forEach(function (b) { b.onclick = close; });
    ov.querySelectorAll('a.edx-b1').forEach(function (a) { a.addEventListener('click', function () { setTimeout(close, 300); }); });
    ov.onclick = function (e) { if (e.target === ov) close(); };
    root.appendChild(ov);
  }
  function welcomePopup() {
    popup('<div class="edx-ico"><img src="/logo-edulearnx.png" alt="Shyama" style="width:28px;height:28px;object-fit:contain"></div><h3>Shyama</h3><p>Built by Developer Ayush Pandey.\nSelect any batch to start watching lectures and reading notes.</p><button type="button" class="edx-b1">Continue</button>', function () {
      promoPopup();
    });
    return true;
  }
  function promoPopup() {
    var p = CFG.promo; if (!p || !p.enabled || !p.url || get('edx_promo', '') === p.id) return;
    popup('<div class="edx-ico">' + ICO.gift + '</div><h3>' + esc(p.title) + '</h3><p>' + esc(p.text) + '</p><a class="edx-b1" target="_blank" rel="noopener" href="' + esc(safeUrl(p.url)) + '">' + esc(p.btnText) + '</a><button class="edx-b2">Close</button>', function () { set('edx_promo', p.id); });
  }
  function tgPopup() {
    var t = CFG.telegram; if (!t || !t.enabled || !t.url) return false;
    if (Date.now() - get('edx_tg', 0) < (t.intervalHours || 0) * 3600e3) return false;
    var soc = (CFG.social || []).map(function (s) { return '<a target="_blank" rel="noopener" href="' + esc(safeUrl(s.url)) + '">' + esc(s.label) + '</a>'; }).join('');
    popup('<div class="edx-ico">' + ICO.send + '</div><h3>' + esc(t.title) + '</h3><p>' + esc(t.text) + '</p><a class="edx-b1" target="_blank" rel="noopener" href="' + esc(safeUrl(t.url)) + '">' + esc(t.btnText || 'Join Telegram Channel') + '</a>' +
      (soc ? '<div class="edx-soc">' + soc + '</div>' : '') + '<button class="edx-b2">Later</button>', function () { set('edx_tg', Date.now()); promoPopup(); });
    return true;
  }
  function startPopups() { setTimeout(function () { if (!welcomePopup()) promoPopup(); }, 600); }

  var bar;
  function announce() {
    var a = CFG.announcement; if (bar) { bar.remove(); bar = null; }
    if (!a || !a.enabled || !a.text || get('edx_ann_x', '') === a.text) return;
    bar = $('div', { id: 'edx-bar' }, esc(a.text) + (a.link ? '<a target="_blank" rel="noopener" href="' + esc(safeUrl(a.link)) + '">Open</a>' : '') + '<button aria-label="Dismiss">×</button>');
    if (a.color) bar.style.borderBottomColor = a.color;
    bar.querySelector('button').onclick = function () { set('edx_ann_x', a.text); bar.remove(); };
    root.appendChild(bar);
  }
  var mnt;
  function maintenance() {
    var m = CFG.maintenance; if (mnt) { mnt.remove(); mnt = null; }
    if (!m || !m.enabled) return;
    mnt = $('div', { class: 'edx-ov', style: 'z-index:100000;background:#141415' }, '<div class="edx-card"><div class="edx-ico">' + ICO.wrench + '</div><h3>Maintenance</h3><p>' + esc(m.message) + '</p><a class="edx-b1" target="_blank" rel="noopener" href="' + esc(safeUrl((CFG.telegram || {}).url)) + '">Check updates on Telegram</a></div>');
    root.appendChild(mnt);
  }
  function applyFeatures() {
    var f = CFG.features || {}, show = function (el, on) { el.style.setProperty('display', on ? 'flex' : 'none', 'important'); };
    show(tg, f.tgButton !== false); show(bell, f.bell !== false); show(share, f.share !== false); show(inst, f.install !== false && !!dp);
    root.style.setProperty('--a', CFG.accent || '#e5a93c'); cst.textContent = CFG.customCss || ''; upd();
  }

  var first = true;
  function load() {
    fetch('/edx-config.json?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (c) {
      var prev = CFG; CFG = c; if (c.telegram && c.telegram.url) tg.href = safeUrl(c.telegram.url);
      c.notifications = c.notifications || []; applyFeatures(); announce(); maintenance(); badge();
      var rt = get('edx_rt', null); if (c.reloadToken && rt !== c.reloadToken) { set('edx_rt', c.reloadToken); if (rt !== null) { location.reload(); return; } }
      if (first) { first = false; startPopups(); }
      else if (prev) {
        var ids = (prev.notifications || []).map(function (n) { return n.id; });
        c.notifications.filter(function (n) { return ids.indexOf(n.id) < 0; }).forEach(function (n) {
          toast(n.title + ' — ' + n.message, function () { bell.click(); });
          try { if (window.Notification && Notification.permission === 'granted') new Notification(n.title, { body: n.message, icon: '/icon-192.png' }); } catch (e) {}
        });
      }
      if (panel.style.display === 'flex') render();
    }).catch(function () {});
  }
  load(); setInterval(load, 45000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) load(); });
  bell.addEventListener('click', function () { try { if (window.Notification && Notification.permission === 'default') Notification.requestPermission(); } catch (e) {} }, { once: true });

  if (!sessionStorage.getItem('edx_hit')) { sessionStorage.setItem('edx_hit', 1); fetch('/edx-api/hit', { method: 'POST' }).catch(function () {}); }

  /* Brand safety net & Load More fallback */
  (function () {
    var W1 = 'Stu' + 'dy', W2 = 'Bi' + 'son', EMO = String.fromCodePoint(0x1F9AC), ATTR = ['title', 'alt', 'placeholder', 'aria-label', 'content'];
    var RE = new RegExp(W1 + '[\\s\\u00a0]*' + W2, 'gi'), EM = new RegExp('[\\s\\u00a0]*' + EMO, 'g'), LOW = new RegExp(W2, 'i');
    var fix = function (t) { return (t.indexOf(EMO) > -1 || LOW.test(t) || /study\s+(?:premium|shyama)/i.test(t)) ? t.replace(EM, '').replace(RE, 'Shyama').replace(/study\s+(?:premium|shyama)/gi, 'Shyama') : t; };
    function node(n) {
      if (n.nodeType === 3) { var v = n.nodeValue, w = fix(v); if (w !== v) n.nodeValue = w; return; }
      if (n.nodeType !== 1 || /^(SCRIPT|STYLE)$/.test(n.tagName) || n.id === 'edx') return;
      for (var i = 0; i < ATTR.length; i++) { var a = n.getAttribute(ATTR[i]); if (a) { var b = fix(a); if (b !== a) n.setAttribute(ATTR[i], b); } }
      for (var c = n.firstChild; c; c = c.nextSibling) node(c);
    }
    var busy = 0;
    function run() {
      busy = 0;
      try { var t = fix(document.title); if (t !== document.title) document.title = t; node(document.documentElement); } catch (e) {}
      try {
        var logo = document.querySelector('header button[aria-label="Shyama home"] span.truncate');
        if (logo && /study\s+shyama/i.test(logo.textContent || '')) logo.textContent = 'Shyama';
        var btns = document.querySelectorAll('button');
        for (var i = 0; i < btns.length; i++) {
          if (!btns[i].disabled && /^\s*Load More\s*$/i.test(btns[i].textContent || '')) { btns[i].click(); break; }
        }
      } catch (e) {}
    }
    var sched = function () { if (!busy) { busy = 1; setTimeout(run, 120); } };
    run();
    try { new MutationObserver(sched).observe(document.documentElement, { childList: true, subtree: true, characterData: true }); } catch (e) {}
  })();

  /* Video stall recovery for mobile/slow connections */
  (function () {
    var timers = new WeakMap();
    function clearT(v) { var t = timers.get(v); if (t) { clearTimeout(t); timers.delete(v); } }
    function arm(v) {
      clearT(v);
      if (!v || v.paused || v.ended) return;
      timers.set(v, setTimeout(function () {
        if (v.paused || v.ended || v.readyState >= 3) return;
        try {
          if (v.buffered && v.buffered.length) {
            for (var i = 0; i < v.buffered.length; i++) {
              if (v.currentTime < v.buffered.start(i) && v.buffered.start(i) - v.currentTime < 2) {
                v.currentTime = v.buffered.start(i) + 0.05;
                break;
              }
            }
          }
          v.play().catch(function () {});
        } catch (e) {}
      }, 8000));
    }
    document.addEventListener('waiting', function (e) { if (e.target && e.target.tagName === 'VIDEO') arm(e.target); }, true);
    document.addEventListener('stalled', function (e) { if (e.target && e.target.tagName === 'VIDEO') arm(e.target); }, true);
    ['playing', 'pause', 'ended', 'canplay'].forEach(function (ev) {
      document.addEventListener(ev, function (e) { if (e.target && e.target.tagName === 'VIDEO') clearT(e.target); }, true);
    });
  })();
})();
