/* Variation K inner pages: folder trays (Shinta, lifted) pushed home as you scroll on desktop, a tab row on phones. */
(() => {
const { $, $$, clamp } = K;
const io3 = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const trays = $$('.tray'), trow = $$('.tabrow button'), mq = matchMedia('(max-width: 809.98px)');
const showTray = i => {
  if (!trays[i] || trays[i].classList.contains('on')) return;
  trays.forEach((p, k) => p.classList.toggle('on', k === i)); trow.forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
  const c = $('.tray-card', trays[i]), n = $('.tray-n', trays[i]);
  c.animate([{ opacity: 0, transform: 'translateY(30px)' }, { opacity: 1, transform: 'none' }], { duration: 1000, easing: K.E_OUT, fill: 'backwards' });
  if (n) n.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 1200, delay: 120, easing: K.E_OUT, fill: 'backwards' });
};
trow.forEach((b, i) => { b.addEventListener('click', () => showTray(i)); b.addEventListener('keydown', e => { const n = trow.length; let j = null; if (e.key === 'ArrowRight') j = (i + 1) % n; if (e.key === 'ArrowLeft') j = (i - 1 + n) % n; if (j === null) return; e.preventDefault(); showTray(j); trow[j].focus(); }); });
let P = null;
$$('.fold .tab').forEach((b, i) => b.addEventListener('click', () => { if (!P) return; const p = P[i]; scrollTo({ top: p.top - p.st + 2, behavior: 'smooth' }); }));
const WR = new WeakMap(); const set = (el, k, v) => { let m = WR.get(el); if (!m) WR.set(el, m = {}); if (m[k] === v) return; m[k] = v; el.style[k] = v; };
function measure() {
  if (!trays.length || mq.matches) { P = null; return; }
  let acc = K.docTop($('#trays'));
  P = trays.map(p => { const t = acc; acc += p.offsetHeight; return { top: t, st: parseFloat(getComputedStyle(p).top) || 0, h: $('.tray-card', p).offsetHeight, el: p.firstElementChild, dim: $('.tray-dim', p), n: $('.tray-n', p) }; });
}
let q = false;
function upd() {
  q = false; if (!P) return; const y = scrollY, vh = innerHeight;
  const k = P.map(p => { const span = Math.min(p.h, vh * 0.7); return io3(clamp((y - (p.top - p.st - span)) / span)); });
  P.forEach((p, i) => { let sum = 0; for (let j = i + 1; j < P.length; j++) sum += k[j];
    set(p.el, 'transform', sum ? `translateY(${(-12 * sum).toFixed(1)}px)` : '');
    set(p.dim, 'opacity', (0.2 * Math.min(1, sum)).toFixed(3));
    if (p.n) { set(p.n, 'opacity', (0.15 + 0.85 * k[i]).toFixed(3)); set(p.n, 'transform', `translateY(${(26 * (1 - k[i])).toFixed(1)}px)`); } });
}
addEventListener('scroll', () => { if (!q) { q = true; requestAnimationFrame(upd); } }, { passive: true });
K.boot(() => { if (K.pageBuild) K.pageBuild(innerHeight); measure(); upd(); });
})();
