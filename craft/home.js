/* Variation L home page: the moving logo, the reel of his jobs, before/after, the pain stage, the need picker, the featured review,
   the services scroller, the trays, the logo lock. Shared engine in craft.js. */
(() => {
const C = window.CRAFT, { $, $$, clamp, lerp, io3, easeOutCubic, set, mk, mkMulti, docTop, splitLines, E_OUT, E_SCRUB } = C;
const root = document.documentElement;
const smooth = t => t * t * (3 - 2 * t);

/* =====================================================================================================
   REEL CONFIG: every film-tied number lives here. Retune when the real 4K Omni films land (NOTES.md, "Retuning").
   t is in screens of scroll inside the pinned stage. Lamp = where the work light sits on each job's frame (x, y as fractions).
   ===================================================================================================== */
const REEL = {
  manifest: '../img/films-r5.json',
  logo: 'r5-logo',
  logoAuto: 0.36,      /* real r5-logo: frames 0-34 frost fills the outlines (plays by itself on load); the scroll lights the bar (~40) and grows the flame (48-72), then it holds */
  autoMs: 2600,
  jobs: {
    boiler:     { film: 'r5-job-boiler',     lamp: [0.57, 0.42] },   /* Navien unit, centre right */
    furnace:    { film: 'r5-job-furnace',    lamp: [0.55, 0.5] },    /* Bryant cabinet and plenum */
    heatpump:   { film: 'r5-job-heatpump',   lamp: [0.32, 0.42] },   /* two-fan unit, left of frame */
    minisplit:  { film: 'r5-job-minisplit',  lamp: [0.55, 0.32] },   /* wall unit, upper middle */
    condensers: { film: 'r5-job-condensers', lamp: [0.45, 0.62] },   /* the two units, lower half */
  },
  /* phones load every 2nd frame of any set over ~12 MB (measured 2026-12-11: condensers mh 16.6 MB, heat pump mh 14.7 MB; every m base set is under 10.3 MB) */
  phoneStride: { 'r5-job-condensers': { mh: 2 }, 'r5-job-heatpump': { mh: 2 } },
  order: { heat: ['boiler', 'furnace', 'heatpump', 'minisplit', 'condensers'], cool: ['condensers', 'minisplit', 'heatpump', 'furnace', 'boiler'] },
  t: { grow: [0, 1.0], logoScroll: 1.15, brandIn: [0.5, 0.9], brandOut: [1.18, 1.42], titleIn: [1.22, 1.5], J0: 1.75, D: 1.3, sweep: 0.46, exit: 0.6 },
  /* the logo's frame on the first screen (fraction of the stage), desktop and phone */
  box: { d: { w: 0.36, maxW: 720, ar: 16 / 9, cx: 0.56, cy: 0.555 }, m: { w: 0.84, ar: 0.84, cx: 0.5, cy: 0.52 } },
};
const T = REEL.t, JOBS_END = T.J0 + 5 * T.D, TT = JOBS_END + T.exit;

/* ---------- elements ---------- */
const reel = $('#top'), rstage = $('#rstage'), rinner = $('#rinner'), rpool = $('#rpool');
const title = $('#hTitle'), row = $('#hRow'), hcap = $('#hCap'), brandline = $('#brandline'), chtitle = $('#chtitle'), chk = $('#chk'), chH = $('#chH');
const lcan = $('#logoCan'), lctx = lcan.getContext('2d');
const rcs = [$('#rcA'), $('#rcB')], rctx = rcs.map(c => c.getContext('2d'));
const rshade = $('#rshade'), torch = $('#torch'), lamp = $('#lamp'), rvig = $('#rvig');
const jcs = {}; $$('.jc').forEach(el => jcs[el.dataset.key] = el);

setTimeout(() => reel.classList.add('is-open'), 1900);
const placed = () => requestAnimationFrame(() => reel.classList.add('is-placed'));
(document.fonts ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1200))]) : Promise.resolve()).then(() => setTimeout(placed, 30));
/* the true rating counts up once (ledger: 5.0 from 7 reviews) */
{ const rate = $('#rate'), t0 = performance.now() + 500; rate.textContent = '0.0';
  const f = t => { const p = clamp((t - t0) / 1100); rate.textContent = (5 * easeOutCubic(p)).toFixed(1); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }

/* ---------- the first screen: the depth sandwich around the logo's frame ---------- */
const S = { SW: 1, SH: 1, box: { x: 0, y: 0, w: 1, h: 1 }, top: 0, L: 1 };
let portrait = innerHeight > innerWidth, dpr = 1;
function placeHero() {
  const Wd = innerWidth, H = rstage.clientHeight || innerHeight, ph = Wd <= 860, b = REEL.box[ph ? 'm' : 'd'];
  const bw = ph ? Wd * b.w : Math.min(Wd * b.w, b.maxW), bh = bw / b.ar;
  root.style.removeProperty('--F');
  const l1 = $('.hl--1'), l2 = $('.hl--2');
  let F = parseFloat(getComputedStyle(l1).fontSize) || 150;
  const wOf = el => { const m = el.querySelectorAll('.mk'); return m[m.length - 1].offsetLeft + m[m.length - 1].offsetWidth - m[0].offsetLeft; };
  if (ph) {
    F = Math.min(Wd * 0.214, 150); root.style.setProperty('--F', F.toFixed(1) + 'px');
    const eb = title.querySelector('.hero__eyebrow').offsetHeight;
    const t1 = Math.max(84, H * 0.11); root.style.setProperty('--t1', t1 + 'px');
    const l1bot = t1 + eb + 18 + F * 0.88 * 2 - F * 0.3;
    const capTop = H - 96 - hcap.offsetHeight;
    const top = l1bot - F * 0.2, bot = Math.max(top + bw * 0.62, capTop - F * 1.12 - 10);
    S.box = { x: (Wd - bw) / 2, y: top, w: bw, h: bot - top };
    root.style.setProperty('--t2', (bot - F * 0.34) + 'px');
  } else {
    /* the headline may not run wider than the screen allows */
    const w1 = wOf(l1) / F, w2 = wOf(l2) / F;
    F = Math.min(F, Wd * 0.9 / w1, Wd * 0.9 / w2, H * 0.19); root.style.setProperty('--F', F.toFixed(1) + 'px');
    const bx = Wd * b.cx - bw / 2, by = H * b.cy - bh / 2; S.box = { x: bx, y: by, w: bw, h: bh };
    const eb = title.querySelector('.hero__eyebrow').offsetHeight;
    root.style.setProperty('--t1', (by - F * 0.62 - eb - 16) + 'px');
    root.style.setProperty('--t2', (by + bh - F * 0.2) + 'px');
  }
}

/* =====================================================================================================
   FILMS: canvas frame sequences; the scroll is the playhead (never a <video>, so they run with Reduce Motion on too).
   Counts and folders come from the manifest at runtime. Only the films near the reader stay in memory (logo + current + neighbours).
   ===================================================================================================== */
let WEBP = true;
const webpOK = new Promise(res => { const im = new Image(); im.onload = () => res(im.width === 1); im.onerror = () => res(false); im.src = 'data:image/webp;base64,UklGRiQAAABXRUJQVlA4IBgAAAAwAQCdASoBAAEAAwA0JaQAA3AA/vuUAAA='; });
const FILMS = {};
const fname = (pat, i) => pat.replace(/%0(\d)d/, (_, w) => String(i).padStart(+w, '0'));
function makeFilm(name, e) {
  e = e || {};
  return { name, n: +e.n || 96, dirs: { d: e.d, m: e.m }, hd: e.hd || null, pattern: (WEBP && e.webpPattern) || e.pattern || 'f%03d.jpg', provisional: !!e.provisional,
    frames: [], hdf: [], loaded: 0, set: '', id: 0, done: false, hdStarted: false };
}
const loadFrame = (f, id, i, arr, b, pat) => new Promise(res => { if (arr[i]) return res(); const im = new Image(); im.decoding = 'async'; im.src = b + fname(pat, i);
  im.onload = () => (im.decode ? im.decode() : Promise.resolve()).catch(() => {}).then(() => { if (id === f.id) { arr[i] = im; if (arr === f.frames) f.loaded++; C.kick(); } res(); }); im.onerror = res; });
async function loadBase(f) {
  const setK = portrait ? 'm' : 'd'; if (f.set === setK && f.done) return;
  f.set = setK; const id = ++f.id; f.frames = new Array(f.n); f.hdf = new Array(f.n); f.loaded = 0; f.done = false; f.hdStarted = false; f.busy = true;
  const base = '../img/' + f.dirs[setK] + '/';
  await loadFrame(f, id, 0, f.frames, base, f.pattern); await loadFrame(f, id, f.n - 1, f.frames, base, f.pattern);
  for (const st of [8, 4, 2, 1]) { const q = []; for (let i = 0; i < f.n; i += st) if (!f.frames[i]) q.push(i); for (let k = 0; k < q.length; k += 6) { if (id !== f.id) return; await Promise.all(q.slice(k, k + 6).map(i => loadFrame(f, id, i, f.frames, base, f.pattern))); } }
  if (id === f.id) { f.done = true; f.busy = false; }
}
async function loadHD(f) {
  if (!f || !f.hd || f.hdStarted || !f.done) return; const dir = f.hd[f.set]; if (!dir) return; f.hdStarted = true;
  const id = f.id, hb = '../img/' + dir + '/', pat = (WEBP && f.hd.webpPattern) || f.hd.pattern || f.pattern;
  const ps = REEL.phoneStride[f.name], minSt = (f.set === 'm' && ps && ps.mh) || 1;
  for (const st of [4, 2, 1].filter(v => v >= minSt)) { const q = []; for (let i = 0; i < f.n; i += st) if (!f.hdf[i]) q.push(i); for (let k = 0; k < q.length; k += 4) { if (id !== f.id) return; await Promise.all(q.slice(k, k + 4).map(i => loadFrame(f, id, i, f.hdf, hb, pat))); } }
}
const evict = f => { f.id++; f.frames = []; f.hdf = []; f.loaded = 0; f.set = ''; f.done = false; f.busy = false; f.hdStarted = false; };
const frameAt = (f, i) => { if (!f || !f.frames.length) return null; if (f.hdf[i]) return f.hdf[i]; if (f.frames[i]) return f.frames[i]; for (let d = 1; d < f.n; d++) { if (f.frames[i - d]) return f.frames[i - d]; if (f.frames[i + d]) return f.frames[i + d]; } return null; };
/* the loader: wants an ordered list of film names, loads them in order (base, then HD for the first two), frees the rest */
let want = [], loading = false, ready = false, hasScrolled = false;
async function pump() {
  if (loading || !ready) return; loading = true;
  try {
    for (let guard = 0; guard < 40; guard++) {
      const sk = portrait ? 'm' : 'd';
      const next = want.map(n => FILMS[n]).find(f => f && !(f.done && f.set === sk));
      if (next) { await loadBase(next); continue; }
      const hdNext = hasScrolled && want.slice(0, 2).map(n => FILMS[n]).find(f => f && f.hd && f.hd[f.set] && !f.hdStarted && f.done);
      if (hdNext) { await loadHD(hdNext); continue; }
      break;
    }
  } finally { loading = false; }
}
function setWant(list) {
  const key = list.join(','); if (key === want.join(',') && !portraitChanged) return; portraitChanged = false; want = list;
  Object.values(FILMS).forEach(f => { if (!list.includes(f.name) && (f.frames.length || f.busy)) evict(f); });
  pump();
}
let portraitChanged = false;
Promise.all([webpOK, fetch(REEL.manifest).then(r => r.json()).catch(() => ({}))]).then(([ok, m]) => {
  WEBP = ok;
  FILMS[REEL.logo] = makeFilm(REEL.logo, m[REEL.logo]);
  Object.values(REEL.jobs).forEach(j => FILMS[j.film] = makeFilm(j.film, m[j.film]));
  ready = true; want = []; C.kick(); startAuto();
});

/* the logo plays its first part by itself (frost growing into the mark), once, on load; the scroll then lights the flame */
let autoP = 0, autoStart = 0;
function startAuto() {
  const f = FILMS[REEL.logo]; const t0 = performance.now();
  const wait = () => { if ((f.done || performance.now() - t0 > 2600) && f.loaded > 0) { autoStart = performance.now(); requestAnimationFrame(play); } else setTimeout(wait, 60); };
  const play = t => { autoP = REEL.logoAuto * io3(clamp((t - autoStart) / REEL.autoMs)); C.kick(); if (autoP < REEL.logoAuto) requestAnimationFrame(play); };
  wait();
}

function sizeCanvases() {
  const sw = rstage.clientWidth, sh = rstage.clientHeight; S.SW = sw; S.SH = sh;
  dpr = Math.min(devicePixelRatio || 1, 2, 2560 / Math.max(sw, sh, 1));
  const cw = Math.round(sw * dpr), ch = Math.round(sh * dpr);
  for (const c of [lcan, ...rcs]) if (c.width !== cw || c.height !== ch) { c.width = cw; c.height = ch; c._key = ''; }
  const nowP = innerHeight > innerWidth; if (nowP !== portrait) { portrait = nowP; portraitChanged = true; }
}
/* draw a frame to cover a rect (in CSS px), zoomed by k around the rect's centre */
function cover(ctx, im, x, y, w, h, k = 1) {
  const s = Math.max(w / im.naturalWidth, h / im.naturalHeight) * k, dw = im.naturalWidth * s, dh = im.naturalHeight * s;
  ctx.drawImage(im, (x + (w - dw) / 2) * dpr, (y + (h - dh) / 2) * dpr, dw * dpr, dh * dpr);
}
function drawLogo(im, r, rad, fi) {
  const key = `${im ? im.src : fi}|${r.x.toFixed(1)}|${r.y.toFixed(1)}|${r.w.toFixed(1)}|${r.h.toFixed(1)}|${rad.toFixed(1)}|${lcan.width}`;
  if (key === lcan._key) return; lcan._key = key;
  lctx.clearRect(0, 0, lcan.width, lcan.height);
  lctx.save(); lctx.beginPath();
  if (lctx.roundRect) lctx.roundRect(r.x * dpr, r.y * dpr, r.w * dpr, r.h * dpr, rad * dpr); else lctx.rect(r.x * dpr, r.y * dpr, r.w * dpr, r.h * dpr);
  lctx.clip(); lctx.fillStyle = '#030202'; lctx.fillRect(r.x * dpr, r.y * dpr, r.w * dpr, r.h * dpr);
  if (im) cover(lctx, im, r.x, r.y, r.w, r.h, 1);
  lctx.restore();
  if (rad > 0.5) { lctx.save(); lctx.strokeStyle = 'rgba(255,214,170,0.28)'; lctx.lineWidth = Math.max(1, dpr); lctx.beginPath(); if (lctx.roundRect) lctx.roundRect(r.x * dpr + 0.5, r.y * dpr + 0.5, r.w * dpr - 1, r.h * dpr - 1, rad * dpr); lctx.stroke(); lctx.restore(); }
  C.probe.draws = (C.probe.draws || 0) + 1;
}
function drawJob(ci, im, fi, k, name) {
  const c = rcs[ci], key = im ? `${im.src}|${k.toFixed(4)}|${c.width}|${c.height}` : 'empty|' + name;
  if (key === c._key) return; c._key = key;
  rctx[ci].fillStyle = '#0a0806'; rctx[ci].fillRect(0, 0, c.width, c.height); if (im) cover(rctx[ci], im, 0, 0, S.SW, S.SH, k);
  C.probe.draws = (C.probe.draws || 0) + 1;
}

/* ---------- the reel, one update per frame ---------- */
const order = () => REEL.order[C.season];
const P = {};
function reelUpdate(y) {
  const s = (y - S.top) / S.L * TT; P.s = s;
  /* past the reel: hide it whole (children that set their own visibility too), so a fast fling never leaves a film on screen */
  if (s > TT + 0.05) { set(rinner, 'visibility', 'hidden'); set(rinner, 'opacity', '0'); rcs.forEach(c => set(c, 'visibility', 'hidden')); set(lcan, 'visibility', 'hidden'); setWant([]); return; }
  set(rinner, 'visibility', 'visible');
  const ord = order();
  /* which films to keep: the logo near the start, then the job in view and its neighbours */
  const cur = clamp(Math.floor((s - T.J0) / T.D), -1, 4);
  const list = []; if (s < T.J0 + T.D) list.push(REEL.logo);
  /* before the reader scrolls, the first screen loads only the logo's base frames (weight); the reel starts loading on the first scroll */
  if (y > 4) hasScrolled = true;
  if (hasScrolled) [cur, cur + 1, cur - 1].forEach(k => { if (k >= 0 && k < 5) list.push(REEL.jobs[ord[k]].film); });
  if (ready) setWant(list);

  /* 1. the first screen: the logo's frame grows to the whole stage; the front line passes the lens, the back row falls away */
  const g = io3(clamp((s - T.grow[0]) / (T.grow[1] - T.grow[0]))), b = S.box;
  const r = { x: lerp(b.x, 0, g), y: lerp(b.y, 0, g), w: lerp(b.w, S.SW, g), h: lerp(b.h, S.SH, g) }, rad = 14 * (1 - g);
  const swept0 = s > T.J0 + T.sweep + 0.02;
  set(lcan, 'visibility', swept0 ? 'hidden' : 'visible');
  if (!swept0) {
    const LF = FILMS[REEL.logo];
    const sp = REEL.logoAuto + (1 - REEL.logoAuto) * clamp(s / T.logoScroll);
    const lp = s > 0.002 ? Math.max(autoP, sp) : autoP;
    const fi = LF ? Math.round(lp * (LF.n - 1)) : 0;
    drawLogo(frameAt(LF, fi), r, rad, fi);
    /* outgoing under the first job's sweep */
    const e0 = io3(clamp((s - T.J0) / T.sweep));
    set(lcan, 'transform', e0 ? `scale(${(1 + 0.05 * e0).toFixed(4)})` : 'none');
  }
  const e = 1 - Math.cos(clamp(s / 0.9) * Math.PI / 2);
  set(title, 'transform', `translate(${(-S.SW * 0.03 * e).toFixed(1)}px, ${(-S.SH * 0.36 * e).toFixed(1)}px) scale(${(1 + 0.3 * e).toFixed(4)})`);
  set(title, 'opacity', (1 - clamp((s - 0.1) / 0.4)).toFixed(3));
  set(row, 'transform', `translateY(${(S.SH * 0.06 * e).toFixed(1)}px) scale(${(1 - 0.04 * e).toFixed(4)})`);
  set(row, 'opacity', (1 - clamp((s - 0.05) / 0.38)).toFixed(3));
  set(hcap, 'opacity', (1 - clamp(s / 0.25)).toFixed(3));
  set(rpool, 'opacity', (1 - clamp(s / 0.7)).toFixed(3));
  set(rpool, 'transform', `translate(${((b.x + b.w / 2) - S.SW / 2).toFixed(0)}px, ${((b.y + b.h / 2) - S.SH / 2).toFixed(0)}px)`);
  /* 2. the brand moment, then the chapter title */
  const bi = io3(clamp((s - T.brandIn[0]) / (T.brandIn[1] - T.brandIn[0]))), bo = io3(clamp((s - T.brandOut[0]) / (T.brandOut[1] - T.brandOut[0])));
  set(brandline, 'opacity', (bi * (1 - bo)).toFixed(3)); set(brandline, 'transform', `translateY(${(18 * (1 - bi) - 22 * bo).toFixed(1)}px)`);
  const ti = clamp((s - T.titleIn[0]) / (T.titleIn[1] - T.titleIn[0])), to = io3(clamp((s - T.J0) / (T.sweep * 0.7)));
  const tOn = ti > 0.02 && to < 0.98;
  if (chtitle._on !== tOn) { chtitle._on = tOn; chH.querySelectorAll('.mi').forEach((m, i) => { m.style.transition = `transform 1.1s cubic-bezier(.16,1,.3,1) ${tOn ? 0.05 + i * 0.08 : 0}s`; m.style.transform = tOn ? 'none' : (s >= T.J0 ? 'translateY(-112%)' : 'translateY(112%)'); }); chk.style.transition = 'opacity .8s cubic-bezier(.16,1,.3,1)'; chk.style.opacity = tOn ? '1' : '0'; }
  set(chtitle, 'opacity', (1 - to).toFixed(3));

  /* 3. the reel: each job is uncovered by the torch sweep from the right, plays its push, then hands over */
  const vis = [];
  for (let k = 0; k < 5; k++) { const st = T.J0 + k * T.D; if (s >= st && s < st + T.D + T.sweep + 0.001) vis.push(k); }
  let torchX = -1, torchO = 0, shadeO = 0, inCan = -1;
  rcs.forEach(c => c._used = false);
  vis.forEach(k => {
    const ci = k % 2, c = rcs[ci], st = T.J0 + k * T.D, f = FILMS[REEL.jobs[ord[k]].film];
    const ein = io3(clamp((s - st) / T.sweep));                       /* this job sweeping in */
    const eout = io3(clamp((s - (st + T.D)) / T.sweep));              /* the next job sweeping over it */
    const p = clamp((s - st) / (T.D + T.sweep)), fi = f ? Math.round(p * (f.n - 1)) : 0, im = frameAt(f, fi);
    c._used = true;
    set(c, 'visibility', 'visible');
    drawJob(ci, im, fi, 1.06 - 0.06 * ein, f ? f.name : '');
    if (ein < 1) { inCan = ci; set(c, 'clipPath', `inset(0px 0px 0px ${((1 - ein) * S.SW).toFixed(1)}px)`); torchX = (1 - ein) * S.SW; torchO = Math.sin(Math.PI * ein); }
    else set(c, 'clipPath', 'none');
    set(c, 'transform', eout > 0 ? `scale(${(1 + 0.05 * eout).toFixed(4)})` : 'none');
    if (eout > 0) shadeO = Math.max(shadeO, 0.5 * eout);
  });
  rcs.forEach((c, i) => { if (!c._used) set(c, 'visibility', 'hidden'); c.classList.toggle('in', i === inCan); });
  /* the logo dims while the chapter title reads over it, and is "outgoing" under the first sweep */
  if (s < T.J0 + T.sweep) shadeO = Math.max(shadeO, 0.42 * io3(clamp((s - T.brandIn[0]) / 0.5)), s >= T.J0 ? 0.42 + 0.1 * io3(clamp((s - T.J0) / T.sweep)) : 0);
  set(rshade, 'opacity', shadeO.toFixed(3));
  set(torch, 'opacity', torchO.toFixed(3)); if (torchX >= 0) set(torch, 'transform', `translateX(${torchX.toFixed(1)}px)`);

  /* 4. the work light follows the active job; the vignette carries the captions */
  const u = io3(clamp((s - JOBS_END) / T.exit));
  const kf = clamp((s - T.J0) / T.D, 0, 4.999), k0 = Math.floor(kf), kk = smooth(clamp((kf - k0 - (1 - T.sweep / T.D)) / (T.sweep / T.D)));
  const L0 = REEL.jobs[ord[k0]].lamp, L1 = REEL.jobs[ord[Math.min(4, k0 + 1)]].lamp;
  set(lamp, 'transform', `translate(${(lerp(L0[0], L1[0], kk) * S.SW).toFixed(0)}px, ${(lerp(L0[1], L1[1], kk) * S.SH).toFixed(0)}px)`);
  set(lamp, 'opacity', (clamp((s - T.J0) / 0.5) * (1 - u)).toFixed(3));
  set(rvig, 'opacity', (clamp((s - T.J0 - 0.1) / 0.4) * (1 - u)).toFixed(3));
  ord.forEach((key, k) => { const el = jcs[key], st = T.J0 + k * T.D, a = st + T.sweep * 0.75, b2 = k === 4 ? JOBS_END + 0.12 : st + T.D + T.sweep * 0.2;
    const on = s >= a && s <= b2, past = s > b2;
    if (el._on !== on) { el._on = on; el.classList.toggle('is-on', on); } if (el._past !== past) { el._past = past; el.classList.toggle('is-past', past); }
    const n = el.querySelector('.jc__n'), txt = `0${k + 1} / 05`; if (n.textContent !== txt) n.textContent = txt; });

  /* 5. exit: the whole reel steps back and fades into the daylight sections */
  set(rinner, 'transform', u ? `translateY(${(-S.SH * 0.03 * u).toFixed(1)}px) scale(${(1 - 0.08 * u).toFixed(4)})` : 'none');
  set(rinner, 'clipPath', u ? `inset(0px round ${(28 * Math.min(1, u * 3)).toFixed(1)}px)` : 'none');
  set(rinner, 'opacity', (1 - clamp((u - 0.08) / 0.55)).toFixed(3));
  return s < JOBS_END + T.exit * 0.4 ? 'dark' : '';
}

/* =====================================================================================================
   BEFORE AND AFTER: drag, tap or arrow keys. Until the reader touches it, the line settles from the right as the frame arrives.
   ===================================================================================================== */
const cmp = $('#cmp'), knob = $('#cmpKnob'), veil = $('#cmpVeil');
let cmpX = 92, touched = false;
const setX = (x, user) => { cmpX = clamp(x, 0, 100); cmp.style.setProperty('--x', cmpX.toFixed(2) + '%'); if (user) { touched = true; knob.setAttribute('aria-valuenow', Math.round(cmpX)); knob.setAttribute('aria-valuetext', `${Math.round(100 - cmpX)}% after showing`); } };
setX(92);
const fromPtr = e => { const r = cmp.getBoundingClientRect(); setX((e.clientX - r.left) / r.width * 100, true); };
cmp.addEventListener('pointerdown', e => { cmp._p = { x: e.clientX, y: e.clientY, id: e.pointerId, moved: false }; if (e.pointerType === 'mouse') { cmp.setPointerCapture(e.pointerId); cmp._drag = true; fromPtr(e); } });
cmp.addEventListener('pointermove', e => { const p = cmp._p; if (!p) return;
  if (!cmp._drag) { const dx = e.clientX - p.x, dy = e.clientY - p.y; if (Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy)) { cmp._drag = true; try { cmp.setPointerCapture(p.id); } catch (er) {} } else if (Math.abs(dy) > 8) { cmp._p = null; return; } }
  if (cmp._drag) { p.moved = true; fromPtr(e); } });
['pointerup', 'pointercancel'].forEach(t => cmp.addEventListener(t, e => { const p = cmp._p; if (t === 'pointerup' && p && !p.moved && !cmp._drag) fromPtr(e); cmp._drag = false; cmp._p = null; }));
knob.addEventListener('keydown', e => { const st = e.shiftKey ? 20 : 5; let x = cmpX;
  if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') x -= st; else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') x += st; else if (e.key === 'Home') x = 0; else if (e.key === 'End') x = 100; else return;
  e.preventDefault(); setX(x, true); });
function cmpUpdate(y) {
  const top = G.cmpTop, V = G.V, p = clamp((y + V * 0.92 - top) / (V * 0.62));
  set(veil, 'clipPath', `inset(0px 0px 0px ${(io3(p) * 100).toFixed(2)}%)`); set(veil, 'visibility', p >= 1 ? 'hidden' : 'visible');
  if (!touched) { const q = clamp((y + V * 0.7 - top) / (V * 0.7)); const x = lerp(92, 50, io3(q)); if (Math.abs(x - cmpX) > 0.05) setX(x); }
}

/* =====================================================================================================
   THE PAIN STAGE (Shinta's code, unchanged motion; colours follow the season)
   ===================================================================================================== */
const pain = $('#pain'), pstage = $('#pstage'), ptrack = $('#painScroll'), plDark = $('#plDark'), plCool = $('#plCool'), phWrap = $('#phWrap'), phLt = $('#phLt'), phDk = $('#phDk'), phCl = $('#phCl'), phClT = $('#phClT');
const pcs = $$('.pc'), trayMQ = matchMedia('(max-width: 809.98px)');
const placeCards = () => pcs.forEach(c => { (C.phoneMQ.matches ? c.dataset.m : c.dataset.d).split(';').forEach(kv => { const i = kv.indexOf(':'); c.style[kv.slice(0, i).trim()] = kv.slice(i + 1).trim(); }); c._to = parseFloat(getComputedStyle(c).getPropertyValue(trayMQ.matches ? '--tom' : '--tod')); });
const sdt = window.CSS && CSS.supports && CSS.supports('animation-timeline: view()');
const quote = $('#quote'); let qWords = [];
function splitQuote() { quote.innerHTML = quote.textContent.trim().split(/\s+/).map(w => `<span class="sq">${C.esc(w)}</span>`).join(' '); qWords = $$('#quote .sq'); }
function painUpdate(y) {
  const vh = G.V, relY = y - G.pTop, SH = G.sh, R = G.pH - SH;
  const d = io3(clamp((relY + 0.12 * vh) / (0.85 * vh)));
  const c = io3(clamp((relY - (R - 1.0 * vh)) / (0.9 * vh)));
  const Td = SH * (1 - 1.4 * d), dEdge = clamp(Td + 0.2 * SH, 0, SH);
  const Tc = -1.15 * SH * (1 - c), cEdge = clamp(Tc + 1.075 * SH, 0, SH);
  const done = c > 0.999;
  set(plDark, 'transform', `translateY(${Td.toFixed(1)}px)`); set(plDark, 'visibility', done ? 'hidden' : 'visible');
  set(plCool, 'transform', `translateY(${Tc.toFixed(1)}px)`); set(plCool, 'visibility', done ? 'hidden' : 'visible');
  set(phLt, 'clipPath', `inset(0 0 ${(SH - dEdge).toFixed(1)}px 0)`);
  set(phDk, 'clipPath', `inset(${dEdge.toFixed(1)}px 0 0 0)`);
  set(phWrap, 'clipPath', cEdge > 0 ? `inset(${cEdge.toFixed(1)}px 0 0 0)` : 'none');
  set(phCl, 'clipPath', `inset(0 0 ${(SH - cEdge).toFixed(1)}px 0)`);
  const out = io3(clamp(c / 0.35)), inn = io3(clamp((c - 0.35) / 0.55));
  set(phWrap, 'opacity', out ? (1 - out).toFixed(3) : ''); set(phWrap, 'transform', out ? `translateY(${(-26 * out).toFixed(1)}px)` : '');
  set(phClT, 'opacity', inn.toFixed(3)); set(phClT, 'transform', `translateY(${(-30 * (1 - inn)).toFixed(1)}px)`);
  if (!sdt) { const p = clamp((y + vh - G.trTop) / G.trH); pcs.forEach(el => set(el, 'transform', `translateY(${(p * el._to).toFixed(1)}px)`)); }
  const s2 = clamp((y + vh * 0.86 - G.qTop) / (G.qH + vh * 0.3)), lit = s2 * (qWords.length + 3);
  qWords.forEach((w, k) => set(w, 'opacity', (0.14 + 0.86 * clamp(lit - k)).toFixed(2)));
  return dEdge < 38 && cEdge < 38 && relY > -vh && relY < G.pH ? 'dark' : '';
}

/* =====================================================================================================
   WHAT'S GOING ON AT HOME? The season's needs, in customers' words (research/seasonal-intent.md, in its order).
   Each answer: a service from the ledger (rows 13-16), a review sentence word for word, a real job photo, Book prefilled.
   ===================================================================================================== */
const NEEDS = {
  heat: [
    { id: 'no-heat', line: 'No heat this morning. The furnace or boiler stopped.', do: 'Aneudy finds out why the furnace or boiler stopped and gets the heat back on, or quotes a replacement if it’s time.',
      q: 'He even fixed some things with my heating unit I wasn’t aware of.', who: 'Nora Peck', img: ['r5-job-furnace-2.webp', 1223, 2400, '50% 55%', 'A furnace under a silver insulated supply duct in a basement'] },
    { id: 'boiler-leak', line: 'The boiler is leaking.', do: 'He repairs leaking boilers and replaces the ones past saving, in single homes and multi-family buildings.',
      q: 'He also fixed a leak in a boiler in a multi-family building.', who: 'I M', img: ['r5-job-boiler-3.webp', 1999, 2400, '50% 50%', 'A gas boiler with new piping and an expansion tank in a basement'] },
    { id: 'replace', line: 'The old system is dying. I need a replacement.', do: 'New furnaces, boilers and combi boilers, gas or oil, quoted for your house and installed start to finish.',
      q: 'I called him to get a quote on installing a new HVAC unit.', who: 'Nora Peck', img: ['craft-ig-boiler-a.jpg', 826, 1280, '50% 30%', 'A new wall-hung boiler with copper piping on a dark wall'] },
    { id: 'heat-pump', line: 'Oil is so expensive. Is a heat pump worth it?', do: 'He installs heat pumps that heat the house in winter and cool it in summer, and can look at whether one suits your home.',
      q: 'His prices were so reasonable.', who: 'Paula Pressman', img: ['craft-ig-hp-a.jpg', 720, 936, '50% 40%', 'A Bosch ductless outdoor unit mounted on a shingled wall'] },
    { id: 'one-room', line: 'One room never warms up.', do: 'A ductless mini split heats (and cools) just that room, with no ductwork to run.',
      q: 'Honest, Knowledgeable and explains what’s going on as they work…', who: 'Dontay S.', src: 'Yelp review', img: ['r5-job-minisplit-3.webp', 2047, 2400, '50% 45%', 'A Samsung ductless wall unit showing 68 degrees'] },
  ],
  cool: [
    { id: 'ac-broke', line: 'The AC broke and it’s 90 in the house.', do: 'He tracks down why the A/C stopped and fixes it, so the house can cool down again.',
      q: 'He was concerned about how hot it was in the house. Aneudy arrived at our house on time.', who: 'Paula Pressman', img: ['craft-ig-ac-a.jpg', 960, 904, '50% 50%', 'A Bryant condenser on a new concrete pad with gravel around it'] },
    { id: 'not-cooling', line: 'The AC runs but isn’t cooling.', do: 'He checks the whole system, from the outdoor unit to the air coming out of your vents, and fixes what is wrong.',
      q: 'He promptly diagnosed and fixed the problem with our air conditioner.', who: 'Paula Pressman', img: ['craft-ig-ac-c.jpg', 720, 1280, '50% 62%', 'A grey central air condenser on a pad beside a house'] },
    { id: 'new-ac', line: 'I need a new AC. What will it cost?', do: 'Every house is different, so he comes out, looks at what you have and gives you a clear quote.',
      q: 'I called him to get a quote on installing a new HVAC unit.', who: 'Nora Peck', img: ['craft-ig-ac-b.jpg', 560, 964, '50% 50%', 'A new Bryant condenser on a black pad beside a white wall'] },
    { id: 'ductless', line: 'I want AC in rooms without ducts.', do: 'Ductless mini splits cool (and heat) the rooms your ducts don’t reach, one indoor unit per room.',
      q: 'Honest, Knowledgeable and explains what’s going on as they work…', who: 'Dontay S.', src: 'Yelp review', img: ['r5-job-minisplit-3.webp', 2047, 2400, '50% 45%', 'A Samsung ductless wall unit showing 68 degrees'] },
    { id: 'tune-up', line: 'The AC needs a cleaning or tune-up.', do: 'A cleaning and a check before the hottest weeks, so the A/C is ready when you need it.',
      q: 'Aneudy provided an excellent, professional and efficient service.', who: 'Yabreisy Martinez', img: ['craft-ig-hp-a.jpg', 720, 936, '50% 40%', 'A Bosch ductless outdoor unit mounted on a shingled wall'] },
  ],
};
const nlist = $('#nlist'), npanel = $('#npanel'), nmedia = $('#nmedia'), nimg = $('#nimg'), ndo = $('#ndo'), nq = $('#nq'), nwho = $('#nwho'), nbook = $('#nbook');
const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
let needIdx = 0;
const ngrid = $('.need__grid'), nslot = document.createElement('li'); nslot.setAttribute('role', 'presentation'); nslot.className = 'nslot';
const parkSlot = () => { if (nslot.parentElement) nslot.parentElement.removeChild(nslot); };
function placePanel(row) {
  if (C.phoneMQ.matches && row) { const li = row.parentElement; if (li.nextSibling !== nslot) li.after(nslot); if (npanel.parentElement !== nslot) nslot.appendChild(npanel); }
  else if (!C.phoneMQ.matches) { if (npanel.parentElement !== ngrid) ngrid.appendChild(npanel); parkSlot(); }
}
function renderNeeds() {
  const L = NEEDS[C.season];
  if (npanel.parentElement !== ngrid) ngrid.appendChild(npanel); parkSlot();
  nlist.innerHTML = L.map((n, i) => `<li role="presentation"><button class="nrow" type="button" role="tab" id="need-${n.id}" aria-controls="npanel" aria-selected="false" tabindex="-1" data-i="${i}"><span class="n">0${i + 1}</span><strong>${C.esc(n.line)}</strong>${arrow}</button></li>`).join('');
  $$('.nrow', nlist).forEach(b => {
    b.addEventListener('click', () => pickNeed(+b.dataset.i, true));
    b.addEventListener('keydown', e => { const n = L.length; let i = +b.dataset.i;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') i = (i + 1) % n; else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') i = (i - 1 + n) % n; else if (e.key === 'Home') i = 0; else if (e.key === 'End') i = n - 1; else return;
      e.preventDefault(); pickNeed(i, true); $$('.nrow', nlist)[i].focus(); });
  });
  needIdx = -1; pickNeed(0, false);
}
function fillNeed(n, measure) {
  ndo.textContent = n.do; nq.innerHTML = `<span class="hang">“</span>${C.esc(n.q)}”`; nwho.innerHTML = `${C.esc(n.who)} <span>· ${n.src || 'Google review'}</span>`;
  nbook.href = `book/?need=${n.id}`; nbook.setAttribute('aria-label', `Book a visit about: ${n.line}`);
  if (measure) return;
  const [src, w, h, pos, alt] = n.img; const url = '../img/' + src;
  if (nimg.getAttribute('src') !== url) { nimg.src = url; nimg.width = w; nimg.height = h; }
  nimg.style.objectPosition = pos; nimg.alt = alt;
  npanel.setAttribute('aria-labelledby', 'need-' + n.id);
}
function pickNeed(i, user) {
  const L = NEEDS[C.season]; if (i === needIdx) return; needIdx = i; const n = L[i];
  $$('.nrow', nlist).forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
  /* phones: the answer opens right under the row you picked, and that row stays where your finger was */
  const rowEl = $$('.nrow', nlist)[i], before = rowEl.getBoundingClientRect().top;
  placePanel(rowEl);
  if (user && C.phoneMQ.matches) { const d = rowEl.getBoundingClientRect().top - before; if (Math.abs(d) > 1) scrollBy(0, d); }
  fillNeed(n);
  if (user) { C.torchIn(nmedia, 60); $$('.npanel__body > *', npanel).forEach((el, k) => el.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 900, delay: 80 + k * 60, easing: E_OUT, fill: 'backwards' })); }
}

/* =====================================================================================================
   SERVICES (AeroCore's scroller): the photo is uncovered by the torch for the row you point at, or the row you're reading
   ===================================================================================================== */
const SVC = {
  boilers: ['Boilers and combi boilers', 'Gas and combi boilers replaced or repaired, and leaks fixed, in houses and multi-family buildings.', 'heating/'],
  furnaces: ['Furnaces, gas and oil', 'Furnaces installed, replaced or brought back to life, with new ductwork where it’s needed.', 'heating/'],
  heatpumps: ['Heat pumps', 'Heat in winter and cooling in summer, from one outdoor unit.', null],
  thermostats: ['Thermostats', 'A new thermostat fitted and set up with your system, so it runs when you need it.', null],
  minisplits: ['Ductless mini splits', 'Quiet comfort for the rooms the main system doesn’t reach, without ductwork.', 'cooling/'],
  repairs: ['Repairs and tune-ups', 'Cleaning, tune-ups and fixes that keep the system you have running well.', null],
  ac: ['Central air conditioning', 'New central air, replacements and repairs, so the house stays cool in a heat wave.', 'cooling/'],
};
const svcCard = $('#svc'), svcNow = $('#svcNow'), svcMediaBox = $('#svcMedia'), svcTl = $('#svcTl');
const svcMedia = {}; [...svcMediaBox.children].forEach(el => { if (el.dataset.k) svcMedia[el.dataset.k] = el; });
let svcActive = null, svcScrollIdx = -1, svcHover = false;
const svcKeys = () => $$('.svc__row').map(r => r.dataset.k);
const svcHTML = k => { const [t, d, l] = SVC[k], link = l || (C.season === 'heat' ? 'heating/' : 'cooling/'); return `<b>${t}</b><span>${d}</span><br><a href="${link}">More about ${link === 'heating/' ? 'heating' : 'cooling'}</a>`; };
function setSvc(k, quiet) {
  if (k === svcActive) return;
  const old = svcMedia[svcActive], nu = svcMedia[k];
  if (old) { old.getAnimations().forEach(a => a.cancel()); old.classList.remove('is-on'); if (!quiet) old.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, easing: E_SCRUB }); }
  nu.classList.add('is-on');
  if (!quiet) { nu.getAnimations().forEach(a => a.cancel()); nu.animate([{ clipPath: 'inset(0 100% 0 0)', transform: 'scale(1.05)' }, { clipPath: 'inset(0 0% 0 0)', transform: 'scale(1.012)', offset: 0.78 }, { clipPath: 'inset(0 0% 0 0)', transform: 'scale(1)' }], { duration: 1300, delay: 120, easing: 'cubic-bezier(.45,0,.3,1)', fill: 'backwards' });
    svcTl.animate([{ transform: 'translateX(0%)', opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: 1, offset: 0.68 }, { transform: 'translateX(294%)', opacity: 0, offset: 0.8 }, { transform: 'translateX(294%)', opacity: 0 }], { duration: 1300, delay: 120, easing: 'cubic-bezier(.45,0,.3,1)' }); }
  svcActive = k; $$('.svc__row').forEach(r => r.classList.toggle('is-on', r.dataset.k === k));
  svcNow.innerHTML = svcHTML(k);
  if (!quiet) svcNow.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 900, easing: E_OUT });
}
$$('.svc__row').forEach(r => { r.addEventListener('mouseenter', () => setSvc(r.dataset.k)); r.addEventListener('focus', () => setSvc(r.dataset.k)); r.addEventListener('click', () => setSvc(r.dataset.k)); });
svcCard.addEventListener('mouseenter', () => svcHover = true); svcCard.addEventListener('mouseleave', () => svcHover = false);

/* ---------- true figures count up when they arrive ---------- */
const cio = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; cio.unobserve(e.target);
  const el = e.target, to = +el.dataset.count, t0 = performance.now();
  const f = t => { const p = clamp((t - t0) / 1200); el.textContent = Math.round(to * easeOutCubic(p)); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f);
}), { threshold: 0.6 });
$$('[data-count]').forEach(c => { c.textContent = '0'; cio.observe(c); });

/* ---------- trays: phones tap a tab to push its tray home ---------- */
const kts = $$('.kt'), trow = $$('#tabrow button');
const showKt = i => {
  if (kts[i].classList.contains('on')) return;
  kts.forEach((p, k) => p.classList.toggle('on', k === i)); trow.forEach((b, k) => b.setAttribute('aria-selected', String(k === i)));
  kts[i].querySelector('.kt-card').animate([{ opacity: 0, transform: 'translateY(36px)' }, { opacity: 1, transform: 'none' }], { duration: 1000, easing: E_OUT });
};
trow.forEach(b => b.addEventListener('click', () => showKt(+b.dataset.i)));
$$('.fold .tab').forEach(b => b.addEventListener('click', () => { const p = G.trays && G.trays[+b.dataset.i]; if (p) scrollTo({ top: p.top - p.st + 2, behavior: 'smooth' }); }));
function traysUpdate(y) {
  if (!G.trays) return;
  const vh = G.V, T2 = G.trays, k = T2.map(p => { const span = Math.min(p.h, vh * 0.7); return io3(clamp((y - (p.top - p.st - span)) / span)); });
  T2.forEach((p, i) => { let sum = 0; for (let j = i + 1; j < T2.length; j++) sum += k[j];
    set(p.el, 'transform', sum ? `translateY(${(-12 * sum).toFixed(1)}px)` : ''); set(p.dim, 'opacity', (0.22 * Math.min(1, sum)).toFixed(3)); });
}

/* ---------- the logo lock (MVN) ---------- */
const lock = $('#lock'), stick = $('#stick'), say = $('#say'), sayby = $('#sayby'), ice = $('#ice'), flm = $('#flm'), warm = $('#warm'), wline = $('#warm i'), sbg = $('#sbg');
function lockUpdate(y) {
  const qq = clamp((y - G.lTop) / Math.max(1, G.lH - G.lsh), -0.4, 1), q = clamp(qq);
  const tt = clamp((qq + 0.3) / 0.9), e = io3(tt);
  set(ice, 'transform', e < 1 ? `translateX(${(-(1 - e) * G.xi).toFixed(2)}px)` : 'none');
  set(flm, 'transform', e < 1 ? `translateX(${((1 - e) * G.xf).toFixed(2)}px)` : 'none');
  set(say, 'transform', `translate(-50%, -50%) scale(${e.toFixed(4)})`); set(say, 'opacity', clamp((e - 0.05) / 0.25).toFixed(3));
  const b = easeOutCubic(clamp((q - 0.6) / 0.08)); set(sayby, 'opacity', b.toFixed(3)); set(sayby, 'transform', b < 1 ? `translateY(${((1 - b) * 12).toFixed(2)}px)` : 'none');
  const w = io3(clamp((q - 0.66) / 0.26)), wdone = w > 0.999;
  set(warm, 'transform', w < 1 ? `translateY(${((1 - w) * 100).toFixed(3)}%)` : 'none'); set(wline, 'opacity', (1 - clamp((w - 0.8) / 0.2)).toFixed(3));
  set(sbg, 'visibility', wdone ? 'hidden' : 'visible'); set(warm, 'visibility', wdone ? 'hidden' : 'visible');
  set(say, 'mixBlendMode', wdone ? 'normal' : ''); set(say, 'color', wdone ? G.sayCol : '');
  const nearL = y > G.lTop - G.V && y < G.lTop + G.lH;
  return nearL && (1 - w) * G.lsh > (C.phoneMQ.matches ? 44 : 52) && y + 44 > G.lTop ? 'dark' : '';
}

/* ---------- the band's colours per season, so stages that cover it hand back to it without a seam ---------- */
const STOPS = {
  heat: [[0, '#0f0b08'], [0.13, '#0f0b08'], [0.2, '#e6e5e1'], [0.38, '#ece8e1'], [0.55, '#f1e9dd'], [0.72, '#f1e1c9'], [0.86, '#ecd5b4'], [1, '#e5c79f']],
  cool: [[0, '#090d11'], [0.13, '#090d11'], [0.2, '#f1e8da'], [0.38, '#eeebe5'], [0.55, '#e9ecec'], [0.72, '#e2e9ee'], [0.86, '#d9e3ea'], [1, '#cfdbe4']],
};
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const gradAt = f => { const st = STOPS[C.season]; f = clamp(f); for (let i = 1; i < st.length; i++) if (f <= st[i][0]) { const [o0, h0] = st[i - 1], [o1, h1] = st[i], k = (f - o0) / (o1 - o0), c0 = rgb(h0), c1 = rgb(h1); return `rgb(${c0.map((v, j) => Math.round(lerp(v, c1[j], k))).join(' ')})`; } return 'rgb(229 199 159)'; };
let BANDPTS = [[0, 0]];
const bandPct = y => { const P2 = BANDPTS; if (y <= P2[0][0]) return P2[0][1]; for (let i = 1; i < P2.length; i++) if (y <= P2[i][0]) { const k = (y - P2[i - 1][0]) / Math.max(1, P2[i][0] - P2[i - 1][0]); return lerp(P2[i - 1][1], P2[i][1], k); } return P2[P2.length - 1][1]; };
const bandCol = (y, v) => gradAt(v / (5 * G.V) - bandPct(y) / 100);

/* =====================================================================================================
   BUILD (geometry measured once per layout) and UPDATE (one pass per frame)
   ===================================================================================================== */
const G = C.G;
C.band(g => BANDPTS);
C.build(g => {
  sizeCanvases(); placeHero(); lcan._key = ''; rcs.forEach(c => c._key = '');
  const V = g.V;
  S.top = docTop(reel); S.L = Math.max(1, reel.offsetHeight - rstage.offsetHeight);
  placeCards();
  G.cmpTop = docTop(cmp);
  G.pTop = docTop(pain); G.pH = pain.offsetHeight; G.sh = pstage.offsetHeight; G.trTop = docTop(ptrack); G.trH = ptrack.offsetHeight;
  if (quote._season !== C.season) { quote._season = C.season; quote.textContent = quote.dataset[C.season]; splitQuote(); }
  G.qTop = docTop(quote); G.qH = quote.offsetHeight;
  const capwrap = $('#capwrap'), capSec = $('#services'), stats = $('#stats');
  G.capTop = docTop(capwrap); const capH = capSec.offsetHeight; root.style.setProperty('--capTop', Math.min(24, V - capH) + 'px');
  G.svcTop = G.capTop + (svcCard.getBoundingClientRect().top - capSec.getBoundingClientRect().top); G.svcH = svcCard.offsetHeight;
  G.statsTop = docTop(stats);
  G.lTop = docTop(lock); G.lH = lock.offsetHeight; G.lsh = stick.offsetHeight;
  lock.style.setProperty('--g', (say.offsetHeight / 2 + (C.phoneMQ.matches ? 24 : 34)) + 'px');
  G.xi = innerWidth / 2 + ice.offsetWidth / 2 + 40; G.xf = innerWidth / 2 + flm.offsetWidth / 2 + 40;
  if (!trayMQ.matches) { const b = docTop($('#kts')); let acc = 0; G.trays = kts.map(p => { const t = b + acc; acc += p.offsetHeight; return { top: t, st: parseFloat(getComputedStyle(p).top) || 0, h: p.querySelector('.kt-card').offsetHeight, el: p.firstElementChild, dim: p.querySelector('.kt-dim') }; }); }
  else { G.trays = null; kts.forEach(p => { p.firstElementChild.style.transform = ''; }); }
  /* the band: night behind the reel, the outside tone as the daylight sections begin, the inside tone by the footer */
  const reelEnd = S.top + S.L, M = g.M;
  BANDPTS = [[0, -14], [reelEnd - V * 0.4, -14], [reelEnd, -20], [G.pTop, -24], [G.pTop + G.pH, -30], [G.capTop, -38], [G.statsTop, -46], [G.lTop, -56], [G.lTop + G.lH, -64], [M, -80]];
  for (let i = 1; i < BANDPTS.length; i++) if (BANDPTS[i][0] <= BANDPTS[i - 1][0]) BANDPTS[i][0] = BANDPTS[i - 1][0] + 1;
  const R = G.pH - G.sh, yc = G.pTop + R - 0.1 * V;
  root.style.setProperty('--c0', bandCol(yc, 0)); root.style.setProperty('--c1', bandCol(yc, G.sh));
  const yw = G.lTop + 0.92 * (G.lH - G.lsh);
  lock.style.setProperty('--warmgrad', `linear-gradient(180deg, ${bandCol(yw, 0)}, ${bandCol(yw, G.lsh)})`);
  G.sayCol = 'rgb(' + bandCol(yw, G.lsh / 2).match(/\d+/g).map(v => Math.abs(250 - +v)).join(' ') + ')';
  /* the services step back as the dark band rises; its rules fill with the season's metal */
  mk(capSec, { transform: 'scale(1)', opacity: 1 }, { transform: 'scale(0.92)', opacity: 0.28 }, G.statsTop - V, G.statsTop - V * 0.12);
  const figTop = docTop($('#figs'));
  $$('.stats__fig i b').forEach((r, i) => mk(r, { transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }, figTop - V * 0.85 + i * V * 0.05, figTop - V * 0.45 + i * V * 0.05));
  /* bento lift-in */
  $$('[data-lift]').forEach(c => { const top = G.capTop + (c.getBoundingClientRect().top - capSec.getBoundingClientRect().top), k = +c.dataset.lift;
    mk(c, { transform: 'translateY(110px) scale(0.965)' }, { transform: 'translateY(0px) scale(1)' }, top - V * 1.0 + k * V * 0.05, top - V * 0.5 + k * V * 0.05);
    mk(c, { opacity: 0 }, { opacity: 1 }, top - V * 1.0 + k * V * 0.05, top - V * 0.72 + k * V * 0.05); });
  /* the first service photo is uncovered as the card arrives */
  { const k0 = svcKeys()[0]; setSvc(k0, true); svcScrollIdx = 0; const im = svcMedia[k0];
    if (im.tagName === 'IMG') { mk(im, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }, G.svcTop - V * 0.85, G.svcTop - V * 0.3, 'cubic-bezier(.45,0,.3,1)'); }
    mk(svcTl, { transform: 'translateX(0%)' }, { transform: 'translateX(294%)' }, G.svcTop - V * 0.85, G.svcTop - V * 0.3, 'cubic-bezier(.45,0,.3,1)');
    mkMulti(svcTl, 'opacity', [[G.svcTop - V * 0.85, '0'], [G.svcTop - V * 0.78, '1'], [G.svcTop - V * 0.36, '1'], [G.svcTop - V * 0.3, '0']]); }
  /* the services text box keeps the height of its longest entry, so switching rows never moves the list */
  svcNow.style.minHeight = ''; let mh = 0; const keep = svcActive;
  Object.keys(SVC).forEach(k => { svcNow.innerHTML = svcHTML(k); mh = Math.max(mh, svcNow.offsetHeight); }); svcNow.innerHTML = svcHTML(keep); svcNow.style.minHeight = mh + 'px';
  /* the need panel keeps one height on wide screens, so picking a row never moves the page */
  npanel.style.minHeight = '';
  if (!C.phoneMQ.matches) { let nh = 0; const cur = NEEDS[C.season][Math.max(0, needIdx)]; NEEDS[C.season].forEach(n => { fillNeed(n, true); nh = Math.max(nh, npanel.offsetHeight); }); fillNeed(cur, true); npanel.style.minHeight = nh + 'px'; }
  const statsBot = G.statsTop + $('#stats').offsetHeight;
  G.dockDark = (bl) => (P.s !== undefined && P.s < JOBS_END + T.exit * 0.5) || (bl > G.statsTop && bl < statsBot) || (bl > G.lTop && bl < G.lTop + G.lH * 0.92) || bl > G.footTop;
  /* the reel's own captions split into masked lines */
  $$('[data-klines]').forEach(el => splitLines(el));
});
C.update(y => {
  let dark = reelUpdate(y) === 'dark';
  cmpUpdate(y);
  if (painUpdate(y) === 'dark') dark = true;
  traysUpdate(y);
  if (lockUpdate(y) === 'dark') dark = true;
  /* services follow the reader on scroll unless the pointer is over the card */
  const st = G.svcTop - y, vh = G.V, keys = svcKeys();
  if (st < vh && st + G.svcH > 0) { const idx = Math.min(keys.length - 1, Math.floor(clamp((vh * 0.4 - st) / (G.svcH * 0.8)) * keys.length)); if (idx !== svcScrollIdx) { svcScrollIdx = idx; if (!svcHover) setSvc(keys[idx]); } }
  return dark ? 'dark' : '';
});
C.onResize(soft => { sizeCanvases(); placePanel($$('.nrow', nlist)[Math.max(0, needIdx)]); C.kick(); });
C.onSeason(s => { renderNeeds(); lcan._key = ''; rcs.forEach(c => c._key = ''); });
/* the map's pin rings play once when the map arrives */
const mio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { $('#mapf').classList.add('is-in'); mio.disconnect(); } }), { threshold: 0.5 }); mio.observe($('#mapf'));
setTimeout(() => { const w = $('#bwarm'); if (w) w.remove(); }, 2500);

C.start();

/* ?probe shows a readout for checking a real phone; never shown to visitors */
if (/[?&]probe\b/.test(location.search)) {
  const box = document.createElement('div'); box.style.cssText = 'position:fixed;left:8px;top:90px;z-index:99999;font:600 12px/1.35 ui-monospace,Menlo,monospace;color:#0f0;background:rgba(0,0,0,.78);padding:6px 8px;border-radius:6px;pointer-events:none;white-space:pre';
  document.body.appendChild(box); let fc = 0, ft = performance.now(), lastD = 0; const loop = () => { fc++; requestAnimationFrame(loop); }; requestAnimationFrame(loop);
  setInterval(() => { const now = performance.now(), fps = Math.round(fc * 1000 / (now - ft)); fc = 0; ft = now; const d = (C.probe.draws || 0) - lastD; lastD = C.probe.draws || 0;
    box.textContent = `reel s ${(P.s || 0).toFixed(2)} / ${TT.toFixed(2)}  season ${C.season}  timeline ${C.HAS_ST ? 'scroll' : 'js'}\nwant ${want.join(' ')}\n` + Object.values(FILMS).map(f => `${f.name} ${f.loaded}/${f.n}${f.provisional ? ' (placeholder)' : ''}`).join('\n') + `\nfps ${fps}  draws ${d}/s  worst ${C.probe.worst.toFixed(1)}ms`; }, 1000);
}
window.__craft = { REEL, FILMS, S, G, P, get want() { return want; } };
})();
