/* Variation L inner pages: folder trays (desktop sticky stack, phone tabs), the band, the season's page, then start. */
(() => {
  const C = window.CRAFT, { $, $$, clamp, io3, set, docTop, E_OUT } = C;
  const nav = document.body.dataset.seasonNav; if (nav) C.navOnSeason(JSON.parse(nav));
  C.band(g => [[0, -21], [g.M, -74]]);
  const trayMQ = matchMedia('(max-width: 809.98px)');
  const kts = $$('.kt'), trow = $$('#tabrow button');
  const showKt = i => {
    if (!kts[i] || kts[i].classList.contains('on')) return;
    kts.forEach((p, k) => p.classList.toggle('on', k === i)); trow.forEach((b, k) => b.setAttribute('aria-selected', String(k === i)));
    kts[i].querySelector('.kt-card').animate([{ opacity: 0, transform: 'translateY(36px)' }, { opacity: 1, transform: 'none' }], { duration: 1000, easing: E_OUT });
  };
  trow.forEach(b => b.addEventListener('click', () => showKt(+b.dataset.i)));
  const G = C.G;
  $$('.fold .tab').forEach(b => b.addEventListener('click', () => { const p = G.trays && G.trays[+b.dataset.i]; if (p) scrollTo({ top: p.top - p.st + 2, behavior: 'smooth' }); }));
  if (kts.length) {
    C.build(() => {
      if (!trayMQ.matches) { const b = docTop($('#kts')); let acc = 0; G.trays = kts.map(p => { const t = b + acc; acc += p.offsetHeight; return { top: t, st: parseFloat(getComputedStyle(p).top) || 0, h: p.querySelector('.kt-card').offsetHeight, el: p.firstElementChild, dim: p.querySelector('.kt-dim') }; }); }
      else { G.trays = null; kts.forEach(p => { p.firstElementChild.style.transform = ''; }); }
    });
    C.update(y => {
      if (!G.trays) return;
      const vh = G.V, T2 = G.trays, k = T2.map(p => { const span = Math.min(p.h, vh * 0.7); return io3(clamp((y - (p.top - p.st - span)) / span)); });
      T2.forEach((p, i) => { let sum = 0; for (let j = i + 1; j < T2.length; j++) sum += k[j];
        set(p.el, 'transform', sum ? `translateY(${(-12 * sum).toFixed(1)}px)` : ''); set(p.dim, 'opacity', (0.22 * Math.min(1, sum)).toFixed(3)); });
    });
  }
  /* the first photo on the page is uncovered by the torch as the page opens */
  const first = $('.ih__media.ts'); if (first) C.torchIn(first, 250);
})();
