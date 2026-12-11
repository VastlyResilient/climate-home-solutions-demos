/* Variation J shared engine: the season (switch, wash, memory), the scrubbed scroll timeline, the film loader,
   the header, the menu and the footer's moving logo. Every page loads this, then adds its own builders and frames.
   Scroll is the playhead for every film; nothing here is gated behind Reduce Motion. */
(() => {
const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const lerp = (a, b, t) => a + (b - a) * t;
const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
const io3 = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const sm = t => t * t * (3 - 2 * t);
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const root = document.documentElement;
const E_SCRUB = 'cubic-bezier(.65,0,.35,1)', E_OUT = 'cubic-bezier(.16,1,.3,1)';
const W8 = new Map();
const set = (el, prop, v) => { if (!el) return; let k = W8.get(el); if (!k) W8.set(el, k = {}); if (k[prop] === v) return; k[prop] = v; el.style[prop] = v; };
const phoneMQ = matchMedia('(max-width: 860px)');
const base = document.body.dataset.base || './'; /* path to the house/ folder from this page */
const IMG = base + '../img/';

/* =============================== SEASON =============================== */
const KEY = 'chs-season';
let season = root.dataset.season === 'cool' ? 'cool' : 'heat';
const seasonFns = [];
const bookLabel = s => s === 'cool' ? 'Book a cooling visit' : 'Book a heating visit';
function paintSeasonBits() {
  $$('[data-heat]').forEach(el => { const v = el.dataset[season]; if (v != null && el.textContent !== v) el.textContent = v; });
  $$('[data-heat-html]').forEach(el => { const v = el.dataset[season + 'Html']; if (v != null) el.innerHTML = v; });
  $$('[data-book-label]').forEach(el => { el.textContent = bookLabel(season); });
  $$('a[data-book]').forEach(a => { const p = new URLSearchParams(); if (a.dataset.need) p.set('need', a.dataset.need); p.set('season', season); a.href = base + 'book/?' + p.toString(); });
  $$('.sw').forEach(sw => sw.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.season === season))));
  const mc = $('meta[name="theme-color"]'); if (mc) mc.content = season === 'cool' ? '#d9a752' : '#3f5288';
}
function flickerMark() {
  const f = $('.bmark .f'), r = $('.bmark .r'); if (!f || !f.animate) return;
  /* a short, stepped (about 30 fps) flicker or frost, then rest: never an endless loop */
  if (season === 'heat') f.animate([{ transform: 'translateX(-50%) scaleY(0.55)', opacity: 0.4 }, { transform: 'translateX(-50%) scaleY(1.12)', opacity: 1, offset: 0.35 }, { transform: 'translateX(-50%) scaleY(0.94)', offset: 0.55 }, { transform: 'translateX(-50%) scaleY(1.05)', offset: 0.75 }, { transform: 'translateX(-50%) scaleY(1)', opacity: 1 }], { duration: 1300, easing: 'steps(39, end)' });
  else r.animate([{ transform: 'translateX(-50%) scale(1)' }, { transform: 'translateX(-50%) scale(1.08)', offset: 0.4 }, { transform: 'translateX(-50%) scale(1)' }], { duration: 1100, easing: 'steps(33, end)' });
}
let washing = false;
function setSeason(s, from) {
  if (s !== 'heat' && s !== 'cool') return;
  if (s === season || washing) return;
  try { sessionStorage.setItem(KEY, s); } catch (e) {}
  const wash = $('#wash');
  const apply = () => {
    /* keep the reader's place: the section under the middle of the screen stays where it was */
    const hit = document.elementFromPoint(innerWidth / 2, innerHeight / 2), anc = hit && hit.closest('section, footer, .capwrap'), t0 = anc ? anc.getBoundingClientRect().top : 0;
    season = s; root.dataset.season = s; paintSeasonBits(); seasonFns.forEach(fn => { try { fn(s); } catch (e) { console.error(e); } }); flickerMark();
    if (anc && scrollY > 0) { const d = anc.getBoundingClientRect().top - t0; if (Math.abs(d) > 1) scrollBy(0, d); }
    kick(true); };
  if (!wash || !wash.animate) { apply(); return; }
  washing = true;
  let x = 50, y = 18; if (from && from.getBoundingClientRect) { const r = from.getBoundingClientRect(); x = (r.left + r.width / 2) / innerWidth * 100; y = (r.top + r.height / 2) / innerHeight * 100; }
  wash.style.setProperty('--wx', x.toFixed(1) + '%'); wash.style.setProperty('--wy', y.toFixed(1) + '%');
  wash.style.setProperty('--wash-to', s === 'cool' ? '#a9d8ea' : '#f6c48d');
  wash.style.visibility = 'visible';
  const R = Math.hypot(Math.max(x, 100 - x) / 100 * innerWidth, Math.max(y, 100 - y) / 100 * innerHeight) * 1.05;
  const a = wash.animate([{ clipPath: `circle(0px at ${x}% ${y}%)`, opacity: 0.9 }, { clipPath: `circle(${R}px at ${x}% ${y}%)`, opacity: 0.86 }], { duration: 620, easing: E_OUT, fill: 'forwards' });
  setTimeout(apply, 380);
  a.finished.then(() => wash.animate([{ opacity: 0.86 }, { opacity: 0 }], { duration: 720, easing: E_OUT, fill: 'forwards' }).finished).then(() => { a.cancel(); wash.style.visibility = 'hidden'; washing = false; }).catch(() => { wash.style.visibility = 'hidden'; washing = false; });
}
function wireSwitches(scope = document) {
  $$('.sw', scope).forEach(sw => {
    if (sw._wired) return; sw._wired = true;
    sw.addEventListener('click', e => { const b = e.target.closest('button[data-season]'); if (!b) return; const go = sw.dataset.go; if (go && b.dataset.season !== (sw.dataset.here || '')) { navSeason(b.dataset.season, go); return; } setSeason(b.dataset.season, b); });
    sw.addEventListener('keydown', e => { if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return; e.preventDefault(); const next = e.key === 'ArrowRight' ? 'cool' : 'heat'; const b = sw.querySelector(`button[data-season="${next}"]`); if (b) { b.focus(); b.click(); } });
  });
}
/* on the service pages the switch takes you to the other season's page, after the same wash */
function navSeason(s, map) {
  try { sessionStorage.setItem(KEY, s); } catch (e) {}
  const url = JSON.parse(map)[s]; const wash = $('#wash');
  if (!wash || !wash.animate) { location.href = url; return; }
  wash.style.setProperty('--wash-to', s === 'cool' ? '#a9d8ea' : '#f6c48d'); wash.style.setProperty('--wx', '50%'); wash.style.setProperty('--wy', '20%'); wash.style.visibility = 'visible';
  wash.animate([{ clipPath: 'circle(0px at 50% 20%)', opacity: 0.9 }, { clipPath: `circle(${Math.hypot(innerWidth, innerHeight)}px at 50% 20%)`, opacity: 0.92 }], { duration: 520, easing: E_OUT, fill: 'forwards' }).finished.then(() => { location.href = url; });
}
addEventListener('pageshow', e => { if (e.persisted) { const w = $('#wash'); if (w) { w.getAnimations().forEach(a => a.cancel()); w.style.visibility = 'hidden'; } } });

/* =============================== MENU =============================== */
const menuBtn = $('#menuBtn'), menu = $('#menu');
const setMenu = open => { if (!menu) return; menu.classList.toggle('is-open', open); menuBtn.setAttribute('aria-expanded', String(open)); menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menuBtn.querySelector('.m1').setAttribute('d', open ? 'M6 6l12 12' : 'M4 8h16'); menuBtn.querySelector('.m2').setAttribute('d', open ? 'M18 6L6 18' : 'M4 16h16'); };
if (menuBtn) { menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('is-open'))); menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); }); addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); }); }

/* =============================== FILMS (read from ../img/films-r5.json at runtime) =============================== */
const fmt = (pat, i) => pat.replace(/%0(\d+)d/, (m, w) => String(i).padStart(+w, '0')).replace('%d', String(i));
const WEBP = new Promise(res => { const t = new Image(); t.onload = () => res(t.width > 0); t.onerror = () => res(false); t.src = 'data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA'; });
let manifestP = null;
const manifest = () => manifestP || (manifestP = fetch(IMG + 'films-r5.json', { cache: 'no-cache' }).then(r => r.json()).catch(() => null));
/* one film: base set coarse to fine (first and last, every 8th, 4th, 2nd, rest), then the HD layer if the manifest has one */
function makeFilm(name, spec, portrait, onFrame, opt = {}) {
  const f = { name, spec, n: spec.n, portrait, step: opt.step || 1, frames: new Array(spec.n), loaded: 0, id: 0, base: 'idle', hd: 'idle', endblur: null };
  f.near = i => { const fr = f.frames; i = Math.max(0, Math.min(f.n - 1, i | 0)); if (fr[i]) return fr[i]; for (let d = 1; d < f.n; d++) { if (fr[i - d]) return fr[i - d]; if (fr[i + d]) return fr[i + d]; } return null; };
  const one = (i, id, src) => new Promise(res => { const im = new Image(); im.decoding = 'async'; im.src = src;
    im.onload = () => (im.decode ? im.decode() : Promise.resolve()).catch(() => {}).then(() => { if (id === f.id) { const was = f.frames[i]; f.frames[i] = im; if (!was) f.loaded++; onFrame && onFrame(f, i); } res(); });
    im.onerror = res; });
  f.load = async (hd, coarseOnly) => {
    if (hd && !spec.hd) return true;
    const id = hd ? f.id : ++f.id; if (!hd && !f.frames.some(Boolean)) f.loaded = 0;
    f[hd ? 'hd' : 'base'] = 'loading';
    const useWebp = await WEBP;
    const folder = hd ? (portrait ? spec.hd.m : spec.hd.d) : (portrait ? spec.m : spec.d);
    const pat = hd ? spec.hd.pattern : (useWebp && spec.webpPattern ? spec.webpPattern : spec.pattern || 'f%03d.jpg');
    const N = f.n, done = new Set(), src = i => IMG + folder + '/' + fmt(pat, i);
    if (!hd && spec.endblur && !f.endblur) { const e = new Image(); e.decoding = 'async'; e.src = IMG + (portrait ? spec.endblur.m : spec.endblur.d); e.onload = () => { f.endblur = e; onFrame && onFrame(f, -1); }; }
    const steps = (coarseOnly ? [N, 8] : [N, 8, 4, 2, 1]).filter(st => st === N || st >= f.step); /* a stride of 2 on phones for the heavy sets */
    for (const st of steps) { const q = []; if (st === N) { if (hd || !f.frames[0]) q.push(0); if (hd || !f.frames[N - 1]) q.push(N - 1); done.add(0); done.add(N - 1); } else for (let i = 0; i < N; i += st) if (!done.has(i) && (hd || !f.frames[i])) q.push(i);
      q.forEach(i => done.add(i));
      for (let k = 0; k < q.length; k += 6) { if (id !== f.id) return false; await Promise.all(q.slice(k, k + 6).map(i => one(i, id, src(i)))); } }
    if (id !== f.id) return false;
    f[hd ? 'hd' : 'base'] = coarseOnly ? 'coarse' : 'done'; return true;
  };
  return f;
}
/* cover-fit an image into a rect of a 2D context */
function coverInto(c, im, x, y, w, h, alpha = 1, k = 1, fx = 0.5, fy = 0.5) {
  if (!im || alpha <= 0.001) return;
  const iw0 = im.naturalWidth || im.width, ih0 = im.naturalHeight || im.height;
  const s = Math.max(w / iw0, h / ih0) * k, iw = iw0 * s, ih = ih0 * s;
  c.globalAlpha = Math.min(1, alpha); c.drawImage(im, x + (w - iw) * fx, y + (h - ih) * fy, iw, ih); c.globalAlpha = 1;
}

/* =============================== SCRUBBED TIMELINE =============================== */
const HAS_ST = typeof ScrollTimeline === 'function';
let tl = null, anims = [], M = 1, V = innerHeight;
const docTop = el => { let y = 0; while (el) { y += el.offsetTop; el = el.offsetParent; } return y; };
const H = window.HOUSE = { clamp, lerp, easeOutCubic, io3, sm, $, $$, esc, set, W8, E_SCRUB, E_OUT, phoneMQ, base, IMG, docTop,
  get season() { return season; }, setSeason, onSeason: fn => seasonFns.push(fn), bookLabel, wireSwitches, paintSeasonBits,
  manifest, makeFilm, coverInto, lite: matchMedia('(max-width: 860px), (pointer: coarse)').matches, builders: [], frames: [], natTop: null, darkAt: null, bandPoints: null, G: {} };
function mk(el, from, to, s, e, easing = E_SCRUB) {
  if (!el) return null;
  let a = clamp(s / M), b = clamp(e / M);
  if (b - a < 0.0002) { if (b >= 0.9998) a = b - 0.0002; else b = a + 0.0002; }
  const kf = [{ ...from, offset: 0 }, { ...from, offset: a, easing }, { ...to, offset: b }, { ...to, offset: 1 }];
  const an = HAS_ST ? el.animate(kf, { timeline: tl, fill: 'both' }) : el.animate(kf, { duration: 1000, fill: 'both' });
  if (!HAS_ST) { an.pause(); an.currentTime = clamp(scrollY / M) * 1000; }
  anims.push(an); return an;
}
function mkMulti(el, prop, pts) {
  const kf = [{ [prop]: pts[0][1], offset: 0 }]; pts.forEach(([y, v]) => kf.push({ [prop]: v, offset: clamp(y / M) })); kf.push({ [prop]: pts[pts.length - 1][1], offset: 1 });
  for (let i = 1; i < kf.length; i++) if (kf[i].offset < kf[i - 1].offset) kf[i].offset = kf[i - 1].offset;
  const an = HAS_ST ? el.animate(kf, { timeline: tl, fill: 'both' }) : el.animate(kf, { duration: 1000, fill: 'both' });
  if (!HAS_ST) { an.pause(); an.currentTime = clamp(scrollY / M) * 1000; }
  anims.push(an); return an;
}
H.mk = mk; H.mkMulti = mkMulti;
function splitLines(el) {
  const txt = el._src || (el._src = el.textContent.trim().replace(/\s+/g, ' '));
  el.innerHTML = txt.split(' ').map(w => `<span class="wd">${esc(w)}</span>`).join(' ');
  const lines = []; let cur = [], top = null;
  for (const w of el.children) { const t = w.offsetTop; if (top !== null && Math.abs(t - top) > 3) { lines.push(cur); cur = []; } top = t; cur.push(w.textContent); }
  lines.push(cur);
  el.innerHTML = lines.map(l => `<span class="ml"><span class="mi">${l.map(esc).join(' ')}</span></span>`).join('');
}
H.splitLines = splitLines;
const natTop = el => (H.natTop && H.natTop(el)) ?? docTop(el);

const fword = $('#fword');
if (fword) fword.innerHTML = [...fword.textContent].map(c => c === ' ' ? ' ' : `<span class="ch">${esc(c)}</span>`).join('');
function fitWord() { if (!fword) return; fword.style.fontSize = ''; const cw = fword.clientWidth, sw = fword.scrollWidth; if (sw > cw) fword.style.fontSize = (parseFloat(getComputedStyle(fword).fontSize) * cw / sw * 0.985).toFixed(1) + 'px'; }

function build() {
  anims.forEach(a => a.cancel()); anims = [];
  const sc = document.scrollingElement || root;
  V = innerHeight; M = Math.max(1, sc.scrollHeight - sc.clientHeight); H.M = M; H.V = V;
  if (HAS_ST) tl = new ScrollTimeline({ source: sc, axis: 'block' });
  H.builders.forEach(fn => fn({ M, V, mk, mkMulti, natTop, docTop }));
  /* temperature light: the band slides so the season's outside tone sits over the top and its inside tone over the end */
  const pts = H.bandPoints ? H.bandPoints(M) : [[0, 'translateY(0%)'], [M, 'translateY(-80%)']];
  $$('.temp__band').forEach(b => mkMulti(b, 'transform', pts));
  const wm = $('.temp__mark'); if (wm) mk(wm, { transform: 'translateY(12vh)' }, { transform: 'translateY(-38vh)' }, 0, M, 'linear');
  $$('[data-lines]').forEach(h => { splitLines(h); const top = natTop(h);
    [...h.querySelectorAll('.mi')].forEach((l, i) => mk(l, { transform: 'translateY(112%)' }, { transform: 'translateY(0%)' }, top - V * 1.0 + i * V * 0.04, top - V * 0.66 + i * V * 0.04)); });
  $$('[data-rise]').forEach(el => { const top = natTop(el); mk(el, { opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'translateY(0px)' }, top - V * 0.92, top - V * 0.62); });
  $$('[data-draw]').forEach(el => { const top = natTop(el); mk(el, { transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }, top - V * 0.88, top - V * 0.45); });
  $$('[data-iris]').forEach(el => { const top = natTop(el), r = el.dataset.iris || '18px'; mk(el, { clipPath: `inset(46% 46% 46% 46% round ${r})` }, { clipPath: `inset(0% 0% 0% 0% round ${r})` }, top - V * 0.95, top - V * 0.4); });
  $$('[data-settle]').forEach(im => { const top = natTop(im.parentElement); mk(im, { transform: 'scale(1.12)' }, { transform: 'scale(1)' }, top - V, top - V * 0.25); });
  $$('[data-depth]').forEach(el => { const top = natTop(el), d = +el.dataset.depth || 40; mk(el, { transform: `translateY(${d}px)` }, { transform: `translateY(${-d}px)` }, top - V, top + el.offsetHeight, 'linear'); });
  if (fword) { const wTop = docTop(fword), letters = $$('.ch', fword), s0 = Math.min(wTop - V, M - 260); letters.forEach((l, i) => mk(l, { transform: 'translateY(105%)' }, { transform: 'translateY(0%)' }, s0 + i * 14, Math.min(M, s0 + 170 + i * 14))); }
  footLogo.measure();
}
H.rebuild = () => { W8.clear(); build(); kick(true); };

/* =============================== FOOTER: the moving logo (r5-logo), scrubbed as you arrive =============================== */
const footLogo = (() => {
  const box = $('#flogo'); if (!box) return { measure() {}, frame() {} };
  const cv = box.querySelector('canvas'), cx = cv.getContext('2d'); let film = null, top = 0, h = 1, last = '', started = false, dirty = true;
  const measure = () => { const r = box.getBoundingClientRect(); const d = Math.min(devicePixelRatio || 1, 2); cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); top = docTop($('.site-footer')); h = Math.max(1, $('.site-footer').offsetHeight); dirty = true; last = ''; };
  const start = () => { if (started) return; started = true; manifest().then(m => { const sp = m && m['r5-logo']; if (!sp) return; film = makeFilm('logo', sp, false, () => { dirty = true; kick(); }); film.load(false).then(() => { if (!H.lite) film.load(true); }); }); /* the mark is small: no HD layer on phones */ };
  const frame = y => {
    if (!started && y + V * 3 > top) start();
    if (!film) return;
    const p = clamp((y + V - top) / Math.min(h, V * 0.95)), i = Math.round(sm(p) * (film.n - 1)), im = film.near(i);
    const key = i + (im ? im.src : '');
    if (key === last && !dirty) return; last = key; dirty = false;
    if (!im) return;
    cx.clearRect(0, 0, cv.width, cv.height);
      const iw = im.naturalWidth, ih = im.naturalHeight, sw = iw * 0.66, dh = cv.width * ih / sw; /* the mark spans the middle 60% of the frame: fit that band, centred, on black */
    cx.drawImage(im, (iw - sw) / 2, 0, sw, ih, 0, (cv.height - dh) / 2, cv.width, dh);
  };
  return { measure, frame };
})();

/* =============================== ONE FRAME PER SCROLL =============================== */
const nav = $('#nav');
let lastY = -1, queued = false, forceNext = false;
function frame() {
  queued = false;
  const y = scrollY, force = forceNext, moved = y !== lastY || force; forceNext = false;
  if (moved && !HAS_ST) { const ct = clamp(y / M) * 1000; for (const a of anims) a.currentTime = ct; }
  H.frames.forEach(fn => fn(y, moved));
  footLogo.frame(y);
  if (moved && nav) { nav.classList.toggle('is-scrolled', y > 8); nav.classList.toggle('is-dark', !!(H.darkAt && H.darkAt(y + 44))); }
  lastY = y;
}
function kick(force) { if (force) forceNext = true; if (!queued) { queued = true; requestAnimationFrame(frame); } }
H.kick = kick;
addEventListener('scroll', () => kick(), { passive: true });

let lastW = innerWidth, lastH = innerHeight, rz = 0;
H.resizeFns = [];
addEventListener('resize', () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => {
  if (innerWidth === lastW && Math.abs(innerHeight - lastH) < 160 && matchMedia('(pointer: coarse)').matches) { H.resizeFns.forEach(fn => fn(true)); kick(true); return; }
  lastW = innerWidth; lastH = innerHeight; full(); }); });
function full() { fitWord(); H.resizeFns.forEach(fn => fn(false)); build(); W8.clear(); kick(true); }
H.full = full;

/* in-page links land a little below the fixed header */
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; const id = a.getAttribute('href'); if (id.length < 2 && id !== '#') return; const t = id === '#top' || id === '#' ? null : $(id); if (id !== '#top' && id !== '#' && !t) return;
  e.preventDefault(); setMenu(false); scrollTo({ top: t ? docTop(t) - 70 : 0, behavior: 'smooth' }); });

/* Chrome can drop a class or keyframe entrance on a cold load: restart any line that never started */
setTimeout(() => $$('.rise-in .mi, .fade-up').forEach(m => { if (!m.getAnimations().length && getComputedStyle(m).opacity !== '1') { m.style.animation = 'none'; void m.offsetWidth; m.style.animation = ''; } }), 180);

H.start = () => {
  paintSeasonBits(); wireSwitches();
  full();
  document.fonts && document.fonts.ready.then(full);
  addEventListener('load', () => {
    full();
    /* photos load and decode about two screens before they arrive (not all at once at load), so nothing decodes on arrival */
    const ahead = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; ahead.unobserve(e.target); const im = e.target; im.loading = 'eager'; if (im.decode) im.decode().catch(() => {}); }), { rootMargin: '1800px 0px' });
    const watch = () => $$('img[loading=lazy]').forEach(im => ahead.observe(im)); watch(); H.watchImages = watch;
  });
};
})();
