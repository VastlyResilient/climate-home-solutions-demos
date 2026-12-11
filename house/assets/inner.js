/* Service pages (heating/, cooling/): the hero window plays this season's house film as you scroll past it,
   and the "how a visit goes" folder trays push home (desktop) or switch by tab (phones). */
(() => {
const H = window.HOUSE, { clamp, lerp, io3, sm, $, $$, set, E_OUT } = H;
const G = H.G;

/* ---------- the window: the season film, from the front window into the room, scrubbed by scroll ---------- */
const win = $('#win'), cv = win && win.querySelector('canvas'), cx = cv && cv.getContext('2d');
let film = null, last = '', dirty = true, wTop = 0, wH = 1;
function sizeWin() { if (!win) return; const r = win.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); wTop = H.docTop(win); wH = win.offsetHeight; last = ''; dirty = true; }
if (win) H.manifest().then(m => { const sp = m && m[win.dataset.film]; if (!sp) return;
  film = H.makeFilm(win.dataset.film, sp, false, () => { dirty = true; H.kick(); });
  /* coarse set first; the rest once the visitor scrolls; the HD layer only on wider screens */
  film.load(false, true).then(() => new Promise(res => { if (scrollY > 0) res(); else addEventListener('scroll', res, { once: true, passive: true }); })).then(() => film.load(false)).then(() => { if (!H.lite) film.load(true); }); });
function paintWin(y) {
  if (!film) return;
  const p = clamp((y + 80) / Math.max(1, wTop + wH)), i = Math.round(lerp(0.3, 1, sm(p)) * (film.n - 1)), im = film.near(i);
  const key = i + (im ? im.src : ''); if (key === last && !dirty) return; last = key; dirty = false;
  if (!im) return; cx.clearRect(0, 0, cv.width, cv.height); H.coverInto(cx, im, 0, 0, cv.width, cv.height, 1, 1 + 0.05 * (1 - p));
}

/* ---------- trays ---------- */
const trays = $$('.tray'), trow = $$('#tabrow button');
let trayPhone = matchMedia('(max-width: 809.98px)').matches;
const iris = (el, im, dur = 1100) => { el.animate([{ clipPath: 'inset(46% 46% 46% 46% round 18px)' }, { clipPath: 'inset(0% 0% 0% 0% round 16px)' }], { duration: dur, easing: E_OUT }); if (im) im.animate([{ transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: dur + 300, easing: E_OUT }); };
const showTray = i => { if (trays[i].classList.contains('on')) return; trays.forEach((p, k) => p.classList.toggle('on', k === i)); trow.forEach((b, k) => b.setAttribute('aria-selected', String(k === i)));
  const c = trays[i].querySelector('.tray-card'), fr = trays[i].querySelector('.tray-r'); c.animate([{ opacity: 0, transform: 'translateY(36px)' }, { opacity: 1, transform: 'none' }], { duration: 1000, easing: E_OUT }); iris(fr, fr.querySelector('img'), 1200); };
trow.forEach(b => b.addEventListener('click', () => showTray(+b.dataset.i)));
const tr = $('#tabrow'); if (tr) tr.addEventListener('keydown', e => { if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; const k = trow.findIndex(b => b.getAttribute('aria-selected') === 'true'), n = (k + (e.key === 'ArrowRight' ? 1 : trow.length - 1)) % trow.length; showTray(n); trow[n].focus(); });
$$('.fold .tab').forEach(b => b.addEventListener('click', () => { const P = G.trays; if (!P) return; const p = P[+b.dataset.i]; scrollTo({ top: p.top - p.st + 2, behavior: 'smooth' }); }));

H.resizeFns.push(soft => { if (!soft) trayPhone = matchMedia('(max-width: 809.98px)').matches; sizeWin(); });
H.builders.push(({ V, mk }) => {
  sizeWin(); G.V = V; G.footTop = H.docTop($('#contact'));
  if (!trayPhone && trays.length) { const b = H.docTop($('#trays')); let acc = 0; G.trays = trays.map(p => { const t = b + acc; acc += p.offsetHeight; return { top: t, st: parseFloat(getComputedStyle(p).top) || 0, h: p.querySelector('.tray-card').offsetHeight, el: p.firstElementChild, dim: p.querySelector('.tray-dim'), fr: p.querySelector('.tray-r'), img: p.querySelector('.tray-r img') }; }); }
  else { G.trays = null; const fr = $('#v-1 .tray-r'); if (fr) { const top = H.docTop(fr); mk(fr, { clipPath: 'inset(46% 46% 46% 46% round 16px)' }, { clipPath: 'inset(0% 0% 0% 0% round 16px)' }, top - V * 0.95, top - V * 0.45); } }
});
H.frames.push((y, moved) => {
  paintWin(y);
  if (!moved) return;
  const vh = G.V || innerHeight;
  if (G.trays) { const P = G.trays, k = P.map(p => { const span = Math.min(p.h, vh * 0.7); return io3(clamp((y - (p.top - p.st - span)) / span)); });
    P.forEach((p, i) => { let sum = 0; for (let j = i + 1; j < P.length; j++) sum += k[j];
      set(p.el, 'transform', sum ? `translateY(${(-12 * sum).toFixed(1)}px)` : ''); set(p.dim, 'opacity', (0.2 * Math.min(1, sum)).toFixed(3));
      const kk = sm(clamp(k[i] * 1.15)), q = (46 * (1 - kk)).toFixed(2);
      set(p.fr, 'clipPath', kk >= 1 ? 'inset(0% 0% 0% 0% round 24px)' : `inset(${q}% ${q}% ${q}% ${q}% round ${(10 + 14 * kk).toFixed(1)}px)`);
      if (p.img) set(p.img, 'transform', `scale(${(1.06 - 0.06 * kk).toFixed(4)})`); }); }
});
H.darkAt = line => line > (G.footTop || 1e9);
H.start();
})();
