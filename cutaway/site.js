/* Variation K shared script: season engine (+ the temperature wash), header, menu, footer with the moving logo film,
   scroll-scrubbed reveals on one ScrollTimeline (JS-seeked where ScrollTimeline is missing). Runs with Reduce Motion on. */
(() => {
const root = document.documentElement;
const R = root.dataset.root || '';           /* '' on the home page, '../' on inner pages */
const PAGE = root.dataset.page || 'home';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const eo = t => 1 - Math.pow(1 - t, 3);
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const E_SCRUB = 'cubic-bezier(.65,0,.35,1)', E_OUT = 'cubic-bezier(.16,1,.3,1)';
const K = window.K = { $, $$, clamp, eo, esc, E_SCRUB, E_OUT, R, PAGE };

/* ================= SEASON: ?season= wins, else what this visit already chose, else the date (Oct-Apr heat, May-Sep cool) ================= */
const qs = new URLSearchParams(location.search);
let season = qs.get('season');
if (season !== 'heat' && season !== 'cool') { try { season = sessionStorage.getItem('chs-season'); } catch (e) { season = null; } }
if (season !== 'heat' && season !== 'cool') { const m = new Date().getMonth() + 1; season = (m >= 5 && m <= 9) ? 'cool' : 'heat'; }
/* a season page (heating/, cooling/) is that season by definition */
if (root.dataset.force === 'heat' || root.dataset.force === 'cool') season = root.dataset.force;
const remember = s => { try { sessionStorage.setItem('chs-season', s); } catch (e) {} };
remember(season);
root.dataset.season = season;
const subs = [];
K.season = () => season;
K.onSeason = fn => subs.push(fn);

/* ================= HEADER, MENU, WASH, SPINE, FOOTER (one copy, injected on every page) ================= */
const phoneSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>';
K.phoneSvg = phoneSvg;
const cur = p => PAGE === p ? ' aria-current="page"' : '';
const hdr = document.createElement('header'); hdr.className = 'hdr'; hdr.id = 'hdr';
hdr.innerHTML = `<a class="brand" href="${R || './'}" aria-label="Climate Home Solutions, home"><span class="bmark" aria-hidden="true"><img class="bm-ice" src="${R}../img/mark-roof-snowflake.png" alt="" width="528" height="168"><img class="bm-fl" src="${R}../img/mark-flame.png" alt="" width="442" height="132"></span><b>Climate Home Solutions</b></a>
<nav aria-label="Main"><a href="${R}heating/"${cur('heating')}>Heating</a><a href="${R}cooling/"${cur('cooling')}>Cooling</a><a href="${R}work/"${cur('work')}>His work</a><a href="${R}#reviews">Reviews</a></nav>
<div class="hdr__r"><div class="sw" role="radiogroup" aria-label="Show heating or cooling"><button type="button" role="radio" data-s="heat"><span class="lg">Heating</span><span class="sh">Heat</span></button><button type="button" role="radio" data-s="cool"><span class="lg">Cooling</span><span class="sh">Cool</span></button></div>
<span class="hc"><a class="cta cta--call" href="tel:+14752284977" aria-label="Call (475) 228-4977">${phoneSvg}<span class="l">Call</span><span class="s">Call</span></a><a class="cta cta--book" data-book href="${R}book/"><span class="l"><span class="s-heat">Book a heating visit</span><span class="s-cool">Book a cooling visit</span></span><span class="s">Book</span></a></span>
<button class="mbtn" type="button" aria-expanded="false" aria-controls="menu" aria-label="Open menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path class="m1" d="M4 8h16"/><path class="m2" d="M4 16h16"/></svg></button></div>`;
document.body.prepend(hdr);
const menu = document.createElement('nav'); menu.className = 'menu'; menu.id = 'menu'; menu.setAttribute('aria-label', 'Menu');
menu.innerHTML = `<a href="${R || './'}">Home</a><a href="${R}heating/">Heating</a><a href="${R}cooling/">Cooling</a><a href="${R}work/">His work</a><a href="${R}book/" data-book>Book a visit</a><a href="tel:+14752284977">Call (475) 228-4977</a>`;
hdr.after(menu);
const mbtn = $('.mbtn', hdr);
const setMenu = o => { menu.classList.toggle('is-open', o); mbtn.setAttribute('aria-expanded', String(o)); mbtn.setAttribute('aria-label', o ? 'Close menu' : 'Open menu');
  $('.m1', mbtn).setAttribute('d', o ? 'M6 6l12 12' : 'M4 8h16'); $('.m2', mbtn).setAttribute('d', o ? 'M18 6L6 18' : 'M4 16h16'); };
mbtn.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

const spine = document.createElement('div'); spine.className = 'spine'; spine.setAttribute('aria-hidden', 'true'); spine.innerHTML = '<i class="sp-h"></i><i class="sp-c"></i>';
document.body.prepend(spine);
const washbox = document.createElement('div'); washbox.className = 'washbox'; washbox.setAttribute('aria-hidden', 'true'); washbox.innerHTML = '<div class="wash"></div>'; document.body.appendChild(washbox);
const wash = washbox.firstChild;

const ftrSlot = $('[data-footer]');
if (ftrSlot) {
  ftrSlot.outerHTML = `<footer class="ftr" id="contact"><div class="ftr__in">
  <div class="ftr__top"><h2>Call or text<br><a href="tel:+14752284977">(475) 228-4977</a></h2>
  <nav class="ftr__nav" aria-label="Pages"><p>Pages</p><a href="${R}heating/">Heating</a><a href="${R}cooling/">Cooling</a><a href="${R}work/">His work</a><a href="${R}book/" data-book>Book online</a></nav>
  <nav class="ftr__nav" aria-label="Reach us"><p>Reach us</p><a href="sms:+14752284977">Text</a><a href="mailto:climatehomesolutions@gmail.com">Email</a><a href="https://www.instagram.com/climatehomesolutions/" target="_blank" rel="noopener">Instagram</a></nav></div>
  <div class="ftr__film" role="img" aria-label="The Climate Home Solutions mark: frost forms the roof and snowflake, then the flame lights beneath it"><canvas id="logoFilm" aria-hidden="true"></canvas></div>
  <a class="ftr__brand" href="${R || './'}#top" aria-label="Climate Home Solutions, back to top"><span class="ftr__word" id="fword" aria-hidden="true">Climate Home</span></a>
  <div class="ftr__legal"><span>© 2026 Climate Home Solutions LLC · New Britain, Connecticut</span><span>Booking on this site is a demo: nothing is sent.</span></div></div></footer>`;
}
const fword = $('#fword');
if (fword) fword.innerHTML = [...fword.textContent].map(c => c === ' ' ? ' ' : `<span class="ch">${esc(c)}</span>`).join('');
const fitWord = () => { if (!fword) return; fword.style.fontSize = ''; const cw = fword.parentElement.clientWidth, sw = fword.scrollWidth; if (sw > cw) fword.style.fontSize = (parseFloat(getComputedStyle(fword).fontSize) * cw / sw * 0.985).toFixed(1) + 'px'; };

/* ---------- book links follow the season: <a data-book data-need=".." data-system=".."> ---------- */
const bookLinks = () => $$('a[data-book]').forEach(a => { a.href = window.CHS ? CHS.bookHref({ need: a.dataset.need, system: a.dataset.system }, season, R) : R + 'book/?season=' + season; });

/* ---------- the tiny mark: warms (flame lifts) or frosts (flame sinks and cools) with the season, stepped at ~30 fps, then stops ---------- */
const bmFl = $('.bm-fl', hdr), bmIce = $('.bm-ice', hdr);
let markRun = 0, markV = season === 'heat' ? 1 : 0;
const drawMark = v => { bmFl.style.opacity = (0.18 + 0.82 * v).toFixed(3); bmFl.style.transform = `scale(${(0.55 + 0.45 * v).toFixed(3)}, ${(0.35 + 0.65 * v).toFixed(3)})`; bmIce.style.opacity = (0.82 + 0.18 * (1 - v)).toFixed(3); };
function animMark(to, from) {
  const id = ++markRun, t0 = performance.now(), d = 1600; let last = 0;
  const step = () => { if (id !== markRun) return; const now = performance.now(); if (now - last < 32) { requestAnimationFrame(step); return; } last = now;
    const p = clamp((now - t0) / d), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
    /* a small overshoot breath on the way, so the mark feels alive for a moment */
    const v = from + (to - from) * e + Math.sin(p * Math.PI) * 0.12 * (to ? 1 : -1); markV = clamp(v, 0, 1.1); drawMark(markV); if (p < 1) requestAnimationFrame(step); else drawMark(to); };
  requestAnimationFrame(step);
}

/* ---------- apply a season everywhere (no transition); setSeason adds the wash ---------- */
function apply(s) {
  season = s; root.dataset.season = s; remember(s);
  $$('.sw button', hdr).forEach(b => { const on = b.dataset.s === s; b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; });
  bookLinks();
  if (qs.get('season')) { qs.set('season', s); history.replaceState(null, '', location.pathname + '?' + qs.toString() + location.hash); }
  subs.forEach(fn => fn(s));
}
let washing = false;
K.setSeason = (s, opts = {}) => {
  if (s === season || washing) return;
  if (opts.go) { /* inner service pages: the switch takes you to the other season's page, after the wash */ }
  washing = true; const from = season === 'heat' ? 1 : 0;
  wash.className = 'wash ' + s; washbox.style.visibility = 'visible';
  const ltr = s === 'heat', a = ltr ? -400 : 100, b = ltr ? 100 : -400, D = 1500;
  const an = wash.animate([{ transform: `translateX(${a}vw)` }, { transform: `translateX(${b}vw)` }], { duration: D, easing: 'cubic-bezier(.45,0,.55,1)', fill: 'both' });
  setTimeout(() => { if (opts.go) { remember(s); try { sessionStorage.setItem('chs-washin', s); } catch (e) {} location.href = opts.go; return; } apply(s); animMark(s === 'heat' ? 1 : 0, from); }, D / 2);
  an.finished.then(() => { washbox.style.visibility = 'hidden'; an.cancel(); washing = false; }).catch(() => { washing = false; });
};
const sws = $$('.sw button', hdr);
sws.forEach(b => {
  b.addEventListener('click', () => K.setSeason(b.dataset.s, { go: K.switchGo ? K.switchGo(b.dataset.s) : null }));
  b.addEventListener('keydown', e => {
    let t = null; if (['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(e.key)) t = season === 'heat' ? 'cool' : 'heat'; if (e.key === 'Home') t = 'heat'; if (e.key === 'End') t = 'cool';
    if (!t) return; e.preventDefault(); K.setSeason(t, { go: K.switchGo ? K.switchGo(t) : null }); setTimeout(() => { const nb = sws.find(x => x.dataset.s === t); if (nb && !K.switchGo) nb.focus(); }, 800);
  });
});

/* ================= SCRUB: every scroll-linked move is a Web Animation on one document ScrollTimeline ================= */
const HAS_ST = typeof ScrollTimeline === 'function';
const S = K.scrub = { tl: null, M: 1, list: [] };
K.HAS_ST = HAS_ST;
K.docTop = el => { let y = 0; while (el) { y += el.offsetTop; el = el.offsetParent; } return y; };
S.reset = () => { S.list.forEach(a => a.cancel()); S.list = []; const sc = document.scrollingElement || root; S.M = Math.max(1, sc.scrollHeight - sc.clientHeight); if (HAS_ST) S.tl = new ScrollTimeline({ source: sc, axis: 'block' }); };
S.mk = (el, from, to, s, e, easing = E_SCRUB) => {
  let a = clamp(s / S.M), b = clamp(e / S.M);
  if (b - a < 0.0002) { if (b >= 0.9998) a = b - 0.0002; else b = a + 0.0002; }
  const kf = [{ ...from, offset: 0 }, { ...from, offset: a, easing }, { ...to, offset: b }, { ...to, offset: 1 }];
  const an = HAS_ST ? el.animate(kf, { timeline: S.tl, fill: 'both' }) : el.animate(kf, { duration: 1000, fill: 'both' });
  if (!HAS_ST) { an.pause(); an.currentTime = clamp(scrollY / S.M) * 1000; }
  S.list.push(an); return an;
};
S.seek = y => { if (HAS_ST) return; const ct = clamp(y / S.M) * 1000; for (const a of S.list) a.currentTime = ct; };

/* headlines split into masked lines (re-split when the width changes) */
K.splitLines = el => {
  const txt = el._src || (el._src = el.textContent.trim().replace(/\s+/g, ' '));
  el.innerHTML = txt.split(' ').map(w => `<span class="wd">${esc(w)}</span>`).join(' ');
  const lines = []; let cur = [], top = null;
  for (const w of el.children) { const t = w.offsetTop; if (top !== null && Math.abs(t - top) > 3) { lines.push(cur); cur = []; } top = t; cur.push(w.textContent); }
  lines.push(cur);
  el.innerHTML = lines.map(l => `<span class="ml"><span class="mi">${l.map(esc).join(' ')}</span></span>`).join('');
};
/* the shared reveal grammar: lines rise from masks, small text follows, rules draw, photos settle with depth */
K.reveals = (V, topOf = K.docTop) => {
  $$('[data-lines]').forEach(h => { if (h.closest('[data-skip]')) return; K.splitLines(h); const top = topOf(h);
    $$('.mi', h).forEach((l, i) => S.mk(l, { transform: 'translateY(112%)' }, { transform: 'translateY(0%)' }, top - V * 0.98 + i * V * 0.04, top - V * 0.66 + i * V * 0.04)); });
  $$('[data-rise]').forEach(el => { const top = topOf(el); S.mk(el, { opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'translateY(0px)' }, top - V * 0.92, top - V * 0.62); });
  $$('[data-draw]').forEach(el => { const top = topOf(el); S.mk(el, { transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }, top - V * 0.9, top - V * 0.45); });
  $$('[data-uncover]').forEach(el => { const top = topOf(el); S.mk(el, { clipPath: 'inset(0% 0% 100% 0% round 16px)' }, { clipPath: 'inset(0% 0% 0% 0% round 16px)' }, top - V * 0.92, top - V * 0.42); });
  /* model-like depth: the photo settles 1.06 -> 1 and lifts a little while its contact shadow deepens */
  $$('[data-depth]').forEach(el => { const top = topOf(el), h = el.offsetHeight, im = $('.depth__f img', el), sh = $('.depth__sh', el);
    if (im) S.mk(im, { transform: 'scale(1.07)' }, { transform: 'scale(1)' }, top - V, top + h * 0.3, 'linear');
    S.mk($('.depth__f', el), { transform: 'translateY(30px)' }, { transform: 'translateY(0px)' }, top - V, top - V * 0.35);
    if (sh) S.mk(sh, { opacity: 0.12 }, { opacity: 0.9 }, top - V, top - V * 0.3); });
  if (fword) { const top = K.docTop(fword), s0 = Math.min(top - V, S.M - 260); $$('.ch', fword).forEach((l, i) => S.mk(l, { transform: 'translateY(105%)' }, { transform: 'translateY(0%)' }, s0 + i * 14, Math.min(S.M, s0 + 170 + i * 14))); }
};

/* ================= the moving logo film in the footer (r5-logo, read from the manifest), scrubbed as the footer arrives ================= */
const lc = $('#logoFilm');
const LOGO = { frames: [], n: 0, top: 0, h: 1, last: -1, wanted: false };
function logoWant() {
  if (LOGO.wanted || !lc) return; LOGO.wanted = true;
  fetch(R + '../img/films-r5.json', { cache: 'no-cache' }).then(r => r.json()).then(j => {
    const m = j['r5-logo']; if (!m) return; LOGO.n = m.n;
    const pat = m.webpPattern || m.pattern, name = i => pat.replace(/%0(\d)d/, (_, n) => String(i).padStart(+n, '0'));
    /* phones take every 2nd frame of the logo film; the 16:9 set suits the wide strip on every width */
    const ks = innerWidth <= 900 ? 2 : 1, order = []; for (const st of [8, 2, 1]) for (let i = 0; i < m.n; i += st * ks) if (!order.includes(i)) order.push(i); if (!order.includes(m.n - 1)) order.push(m.n - 1);
    let k = 0; const next = () => { if (k >= order.length) return; const i = order[k++], im = new Image(); im.decoding = 'async';
      im.onload = () => { LOGO.frames[i] = im; LOGO.last = -1; tick(); next(); }; im.onerror = next; im.src = R + '../img/' + m.d + '/' + name(i); };
    next(); next(); next();
  }).catch(() => {});
}
function logoDraw(p) {
  if (!lc || !LOGO.n) return; const fi = Math.round(clamp(p) * (LOGO.n - 1)); let im = LOGO.frames[fi];
  if (!im) for (let d = 1; d < LOGO.n && !im; d++) im = LOGO.frames[fi - d] || LOGO.frames[fi + d];
  if (!im) return; const key = fi + ':' + lc.width; if (key === LOGO.last) return; LOGO.last = key;
  const x = lc.getContext('2d'), s = Math.max(lc.width / im.naturalWidth, lc.height / im.naturalHeight), w = im.naturalWidth * s, h = im.naturalHeight * s;
  x.drawImage(im, (lc.width - w) / 2, (lc.height - h) * 0.42, w, h);
}
function sizeLogo() { if (!lc) return; const r = lc.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); lc.width = Math.round(r.width * d); lc.height = Math.round(r.height * d); LOGO.top = K.docTop(lc); LOGO.h = r.height; LOGO.last = -1; }

/* ================= header state, spine fallback, footer film: one light scroll pass ================= */
let darkZones = [], ctaEl = null, lastY = -1, queued = false, V = innerHeight;
K.darkExtra = null; /* a page can add its own test: (y) => bool */
function measure() {
  V = innerHeight;
  darkZones = $$('[data-dark]').map(el => { const t = K.docTop(el); return [t, t + el.offsetHeight]; });
  const f = $('#contact'); if (f) darkZones.push([K.docTop(f), 1e9]);
  ctaEl = $('[data-hero-cta]'); sizeLogo();
}
function tick() {
  queued = false; const y = scrollY;
  const line = y + 40;
  const dark = darkZones.some(([a, b]) => line >= a && line < b) || (K.darkExtra && K.darkExtra(y));
  hdr.classList.toggle('is-light', !dark);
  if (K.ctaShow) hdr.classList.toggle('has-cta', !!K.ctaShow(y)); else if (ctaEl) { const r = ctaEl.getBoundingClientRect(); hdr.classList.toggle('has-cta', r.bottom < 70); } else hdr.classList.add('has-cta');
  if (!(window.CSS && CSS.supports && CSS.supports('animation-timeline: scroll()'))) { const p = clamp(y / S.M); $$('.spine i').forEach(i => i.style.transform = `translateY(${(-75 * p).toFixed(2)}%)`); }
  if (lc) { if (y + V * 2.5 > LOGO.top) logoWant(); logoDraw(clamp((y + V - LOGO.top) / (V * 0.85))); }
  if (!HAS_ST && y !== lastY) S.seek(y);
  lastY = y;
}
K.tick = () => { if (!queued) { queued = true; requestAnimationFrame(tick); } };
addEventListener('scroll', K.tick, { passive: true });
K.refresh = () => { fitWord(); measure(); K.tick(); };

/* ================= boot ================= */
apply(season); drawMark(markV);
/* arriving from the other season's page: the wash that started there finishes here */
(() => { let w = null; try { w = sessionStorage.getItem('chs-washin'); sessionStorage.removeItem('chs-washin'); } catch (e) {} if (w !== season) return;
  wash.className = 'wash ' + w; washbox.style.visibility = 'visible'; const ltr = w === 'heat';
  const an = wash.animate([{ transform: `translateX(${ltr ? -150 : -150}vw)` }, { transform: `translateX(${ltr ? 100 : -400}vw)` }], { duration: 750, easing: 'cubic-bezier(.2,0,.55,1)', fill: 'both' });
  an.finished.then(() => { washbox.style.visibility = 'hidden'; an.cancel(); }).catch(() => {}); })();
setTimeout(() => animMark(season === 'heat' ? 1 : 0, season === 'heat' ? 0.2 : 0.8), 600);
/* pages call K.boot(build) once their own markup is ready; build(V) lays out their sequences after the shared reset */
K.boot = build => {
  const full = () => { S.reset(); fitWord(); measure(); if (build) build(innerHeight); K.reveals(innerHeight, K.topOf || K.docTop); measure(); lastY = -1; tick(); };
  let lw = innerWidth, lh = innerHeight, rz = 0;
  addEventListener('resize', () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => {
    if (innerWidth === lw && Math.abs(innerHeight - lh) < 160 && matchMedia('(pointer: coarse)').matches) { K.tick(); if (K.onToolbar) K.onToolbar(); return; }
    lw = innerWidth; lh = innerHeight; full(); }); });
  full(); K.full = full;
  if (document.fonts) document.fonts.ready.then(full);
  /* desktop: decode the lazy photos while the visitor watches the chapter; phones keep native lazy loading to save data */
  addEventListener('load', () => { full(); if (matchMedia('(min-width: 901px)').matches) setTimeout(() => (window.requestIdleCallback || (f => setTimeout(f, 1)))(() => $$('img[loading=lazy]').forEach(im => { im.loading = 'eager'; })), 1800); });
};
})();
