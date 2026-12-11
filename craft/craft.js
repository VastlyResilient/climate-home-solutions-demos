/* Variation L shared engine: the season, the header, the temperature wash, the scroll-scrubbed reveals, the torch sweep, the footer.
   Pages register their own builders (geometry -> scrubbed animations) and per-frame updates; everything else is here.
   Only transform, opacity and clip-path are animated. Scrubbed sequences ride a ScrollTimeline where the browser has one
   (compositor-driven), else they are seeked from one rAF. Nothing is gated behind prefers-reduced-motion. */
window.CRAFT = (() => {
  const root = document.documentElement, KEY = 'chs-season';
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
  const lerp = (a, b, t) => a + (b - a) * t;
  const io3 = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const E_SCRUB = 'cubic-bezier(.65,0,.35,1)', E_OUT = 'cubic-bezier(.16,1,.3,1)';
  const W = new Map();
  const set = (el, prop, v) => { if (!el) return; let k = W.get(el); if (!k) W.set(el, k = {}); if (k[prop] === v) return; k[prop] = v; el.style[prop] = v; };
  const phoneMQ = matchMedia('(max-width: 860px)');

  /* ---------------- SEASON ---------------- */
  /* ?season=heat|cool wins; then the visitor's choice this session; else the date (October-April heat, May-September cool).
     The <head> runs the same rule before first paint, so the page never flashes the wrong season. */
  const byDate = () => { const m = new Date().getMonth(); return m >= 4 && m <= 8 ? 'cool' : 'heat'; };
  let season = root.dataset.season === 'cool' || root.dataset.season === 'heat' ? root.dataset.season : byDate();
  const hooks = [];
  function applySeason(s) {
    season = s; root.dataset.season = s;
    try { sessionStorage.setItem(KEY, s); } catch (e) {}
    $$('[data-heat]').forEach(el => { const v = el.dataset[s]; if (v != null) { if (el.hasAttribute('data-html')) el.innerHTML = v; else el.textContent = v; } });
    $$('[data-heat-href]').forEach(el => el.setAttribute('href', el.dataset[s + 'Href']));
    $$('[data-heat-label]').forEach(el => el.setAttribute('aria-label', el.dataset[s + 'Label']));
    $$('[data-order-heat]').forEach(box => { const ord = box.dataset[s === 'heat' ? 'orderHeat' : 'orderCool'].split(','); const kids = new Map([...box.children].filter(c => c.dataset.key).map(c => [c.dataset.key, c])); ord.forEach(k => { const c = kids.get(k); if (c) box.appendChild(c); }); });
    $$('.sw [role="radio"]').forEach(b => { const on = b.dataset.s === s; b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; });
    hooks.forEach(f => f(s));
  }
  /* the temperature wash: a soft field of the new season's light opens from the switch, the content changes under it, it clears */
  const wash = document.createElement('div'); wash.className = 'wash'; wash.setAttribute('aria-hidden', 'true'); wash.innerHTML = '<i class="w-heat"></i><i class="w-cool"></i>'; document.body.appendChild(wash);
  let washing = null;
  function setSeason(s, from) {
    if (s === season && !washing) return;
    const r = from && from.getBoundingClientRect ? from.getBoundingClientRect() : { left: innerWidth * 0.8, top: 30, width: 0, height: 0 };
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    wash.style.setProperty('--wx', x + 'px'); wash.style.setProperty('--wy', y + 'px');
    const layer = wash.querySelector(s === 'heat' ? '.w-heat' : '.w-cool'), other = wash.querySelector(s === 'heat' ? '.w-cool' : '.w-heat');
    other.style.opacity = '0'; layer.style.opacity = '1';
    wash.getAnimations().forEach(a => a.cancel()); wash.style.visibility = 'visible';
    const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) * 1.25;
    const a = wash.animate([{ clipPath: `circle(0px at ${x}px ${y}px)`, opacity: 1 }, { clipPath: `circle(${R}px at ${x}px ${y}px)`, opacity: 1, offset: 0.55 }, { clipPath: `circle(${R}px at ${x}px ${y}px)`, opacity: 0 }], { duration: 1500, easing: 'cubic-bezier(.33,.1,.25,1)' });
    const y0 = scrollY;
    if (navMap && navMap[s] && !location.pathname.endsWith(navMap[s].replace(/^\.\.\//, ''))) { washing = setTimeout(() => { try { sessionStorage.setItem(KEY, s); sessionStorage.setItem('chs-washin', s); } catch (e) {} location.href = navMap[s]; }, 520); return; }
    washing = setTimeout(() => { applySeason(s); rebuild(true); if (Math.abs(scrollY - y0) > 1) scrollTo(0, y0); }, 480);
    a.onfinish = () => { wash.style.visibility = 'hidden'; washing = null; };
  }
  function wireSwitches() {
    $$('.sw').forEach(sw => {
      const btns = $$('[role="radio"]', sw);
      btns.forEach(b => {
        b.addEventListener('click', () => setSeason(b.dataset.s, b));
        b.addEventListener('keydown', e => {
          if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) { e.preventDefault(); const nx = btns[(btns.indexOf(b) + 1) % 2]; nx.focus(); setSeason(nx.dataset.s, nx); }
        });
      });
    });
  }

  /* ---------------- MENU + HEADER ---------------- */
  const menuBtn = $('#menuBtn'), menu = $('#menu');
  if (menuBtn && menu) {
    const setMenu = open => { menu.classList.toggle('is-open', open); menuBtn.setAttribute('aria-expanded', String(open)); menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menuBtn.querySelector('.m1').setAttribute('d', open ? 'M6 6l12 12' : 'M4 8h16'); menuBtn.querySelector('.m2').setAttribute('d', open ? 'M18 6L6 18' : 'M4 16h16'); };
    menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
    menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  }
  const nav = $('#nav'), dock = $('#dock'), lightTop = document.body.hasAttribute('data-light-top');

  /* ---------------- FOOTER WORDMARK ---------------- */
  const fword = $('#fword');
  if (fword) fword.innerHTML = [...fword.textContent].map(c => c === ' ' ? ' ' : `<span class="ch">${esc(c)}</span>`).join('');
  function fitWord() { if (!fword) return; fword.style.fontSize = ''; const cw = fword.clientWidth, sw = fword.scrollWidth; if (sw > cw) fword.style.fontSize = (parseFloat(getComputedStyle(fword).fontSize) * cw / sw * 0.985).toFixed(1) + 'px'; }

  /* ---------------- HEADLINES SPLIT INTO MASKED LINES ---------------- */
  function splitLines(el) {
    const txt = (el._src && el._season === season) ? el._src : (el._src = el.textContent.trim().replace(/\s+/g, ' '));
    el._season = season;
    el.innerHTML = txt.split(' ').map(w => `<span class="wd">${esc(w)}</span>`).join(' ');
    const lines = []; let cur = [], top = null;
    for (const w of el.children) { const t = w.offsetTop; if (top !== null && Math.abs(t - top) > 3) { lines.push(cur); cur = []; } top = t; cur.push(w.textContent); }
    lines.push(cur);
    el.innerHTML = lines.map((l, i) => `<span class="ml"><span class="mi" style="--i:${i}">${l.map(esc).join(' ')}</span></span>`).join('');
  }
  /* seasonal headlines keep both texts; re-split from the right one */
  const reSplit = el => { if (el.dataset.heat != null) el._src = el.dataset[season]; splitLines(el); };

  /* ---------------- SCROLL ENGINE ---------------- */
  const HAS_ST = typeof ScrollTimeline === 'function';
  let tl = null, anims = [], M = 1;
  const docTop = el => { let y = 0; while (el) { y += el.offsetTop; el = el.offsetParent; } return y; };
  function addAnim(el, kf) { const an = HAS_ST ? el.animate(kf, { timeline: tl, fill: 'both' }) : el.animate(kf, { duration: 1000, fill: 'both' }); if (!HAS_ST) { an.pause(); an.currentTime = clamp(scrollY / M) * 1000; } anims.push(an); return an; }
  function mk(el, from, to, s, e, easing = E_SCRUB) {
    let a = clamp(s / M), b = clamp(e / M);
    if (b - a < 0.0002) { if (b >= 0.9998) a = b - 0.0002; else b = a + 0.0002; }
    return addAnim(el, [{ ...from, offset: 0 }, { ...from, offset: a, easing }, { ...to, offset: b }, { ...to, offset: 1 }]);
  }
  function mkMulti(el, prop, pts) {
    const kf = [{ [prop]: pts[0][1], offset: 0 }]; pts.forEach(([y, v]) => kf.push({ [prop]: v, offset: clamp(y / M) })); kf.push({ [prop]: pts[pts.length - 1][1], offset: 1 });
    for (let i = 1; i < kf.length; i++) if (kf[i].offset < kf[i - 1].offset) kf[i].offset = kf[i - 1].offset;
    return addAnim(el, kf);
  }
  /* torch sweep, scroll-scrubbed (reversible): the light edge crosses left to right and uncovers the picture behind it */
  function mkTorch(wrap, top, V, k = 1) {
    const im = wrap.querySelector('img'), tl2 = wrap.querySelector('.tl');
    const a = top - V * 0.92 * k, b = top - V * 0.32 * k;
    mk(im, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }, a, b, 'cubic-bezier(.45,0,.3,1)');
    mk(im, { transform: 'scale(1.05)' }, { transform: 'scale(1)' }, a, b + V * 0.18);
    if (tl2) { mk(tl2, { transform: 'translateX(0%)' }, { transform: 'translateX(294%)' }, a, b, 'cubic-bezier(.45,0,.3,1)'); mkMulti(tl2, 'opacity', [[a, '0'], [a + (b - a) * 0.12, '1'], [b - (b - a) * 0.1, '1'], [b, '0']]); }
  }
  /* torch sweep, time-based (for a choice the reader makes) */
  function torchIn(wrap, delay = 0) {
    const im = wrap.querySelector('img'), tl2 = wrap.querySelector('.tl'); if (!im) return;
    im.getAnimations().forEach(a => a.cancel());
    im.animate([{ clipPath: 'inset(0 100% 0 0)', transform: 'scale(1.05)' }, { clipPath: 'inset(0 0% 0 0)', transform: 'scale(1.012)', offset: 0.78 }, { clipPath: 'inset(0 0% 0 0)', transform: 'scale(1)' }], { duration: 1300, delay, easing: 'cubic-bezier(.45,0,.3,1)', fill: 'backwards' });
    if (tl2) tl2.animate([{ transform: 'translateX(0%)', opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: 1, offset: 0.68 }, { transform: 'translateX(294%)', opacity: 0, offset: 0.8 }, { transform: 'translateX(294%)', opacity: 0 }], { duration: 1300, delay, easing: 'cubic-bezier(.45,0,.3,1)' });
  }

  const builders = [], updaters = [], G = { V: innerHeight };
  let bandPts = null, darkZones = [];
  const band = $('#band'), pools = $$('.pool');
  function build() {
    anims.forEach(a => a.cancel()); anims = []; W.clear();
    const V = innerHeight, sc = document.scrollingElement || root;
    M = Math.max(1, sc.scrollHeight - sc.clientHeight); G.V = V; G.M = M; G.phone = phoneMQ.matches;
    if (HAS_ST) tl = new ScrollTimeline({ source: sc, axis: 'block' });
    builders.forEach(f => f(G));
    /* the workshop band drifts with the page (outside tone at the top of the reading sections, inside tone at the bottom) */
    if (band) {
      const pts = (bandPts && bandPts(G)) || [[0, -18], [M, -80]];
      for (let i = 1; i < pts.length; i++) if (pts[i][0] <= pts[i - 1][0]) pts[i][0] = pts[i - 1][0] + 1;
      mkMulti(band, 'transform', pts.map(([y, p]) => [y, `translateY(${p}%)`]));
    }
    /* the two light pools drift at different depths */
    if (pools[0]) mk(pools[0], { transform: 'translate(0px, 0px)' }, { transform: `translate(${(innerWidth * 0.18).toFixed(0)}px, ${(-V * 0.5).toFixed(0)}px)` }, 0, M, 'linear');
    if (pools[1]) mk(pools[1], { transform: 'translate(0px, 0px)' }, { transform: `translate(${(-innerWidth * 0.12).toFixed(0)}px, ${(-V * 0.85).toFixed(0)}px)` }, 0, M, 'linear');
    /* headlines rise line by line from behind masks; small text follows; hairlines draw; pictures are uncovered by the torch */
    $$('[data-lines]').forEach(h => { reSplit(h); if (h.closest('[data-noscrub]')) return; const top = docTop(h);
      [...h.querySelectorAll('.mi')].forEach((l, i) => mk(l, { transform: 'translateY(112%)' }, { transform: 'translateY(0%)' }, top - V * 1.0 + i * V * 0.04, top - V * 0.66 + i * V * 0.04)); });
    $$('[data-rise]').forEach(el => { if (el.closest('[data-noscrub]')) return; const top = docTop(el); mk(el, { opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'translateY(0px)' }, top - V * 0.92, top - V * 0.62); });
    $$('[data-draw]').forEach(el => { const top = docTop(el); mk(el, { transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }, top - V * 0.88, top - V * 0.45); });
    $$('[data-ts]').forEach(el => mkTorch(el, docTop(el), V, +(el.dataset.ts || 1)));
    /* emblems: the mark drifts slower than the page */
    $$('[data-emblem]').forEach(el => { const top = docTop(el.parentElement), h = el.parentElement.offsetHeight; mk(el, { transform: `translateY(${(V * 0.22).toFixed(0)}px)` }, { transform: `translateY(${(-V * 0.22).toFixed(0)}px)` }, top - V, top + h, 'linear'); });
    /* the footer wordmark rises letter by letter */
    if (fword) { const wTop = docTop(fword), letters = $$('.ch', fword), s0 = Math.min(wTop - V, M - 260); letters.forEach((l, i) => mk(l, { transform: 'translateY(105%)' }, { transform: 'translateY(0%)' }, s0 + i * 14, Math.min(M, s0 + 170 + i * 14))); }
    darkZones = $$('[data-dark]').map(el => [docTop(el), docTop(el) + el.offsetHeight]);
    G.footTop = $('.site-footer') ? docTop($('.site-footer')) : 1e9;
    W.clear();
  }
  let lastY = -1, queued = false, dirty = true;
  const probe = { worst: 0 };
  function update() {
    queued = false; const y = scrollY;
    if (y === lastY && !dirty) return;
    const t0 = performance.now();
    if (!HAS_ST) { const ct = clamp(y / M) * 1000; for (const a of anims) a.currentTime = ct; }
    let dark = false; updaters.forEach(f => { if (f(y, G) === 'dark') dark = true; });
    const line = y + 40; if (darkZones.some(([a, b]) => line > a && line < b) || line > G.footTop) dark = true;
    if (nav) { nav.classList.toggle('is-scrolled', y > 8 || lightTop); nav.classList.toggle('is-dark', dark); }
    if (dock) { const bl = y + innerHeight - 40; dock.classList.toggle('is-dark', G.dockDark ? G.dockDark(bl, y) : (darkZones.some(([a, b]) => bl > a && bl < b) || bl > G.footTop)); }
    lastY = y; dirty = false;
    const dt = performance.now() - t0; if (dt > probe.worst) probe.worst = dt;
  }
  const kick = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener('scroll', kick, { passive: true });
  function rebuild(keep) { fitWord(); build(); dirty = true; update(); }
  let lastW = innerWidth, lastH = innerHeight, rz = 0;
  addEventListener('resize', () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => {
    if (innerWidth === lastW && Math.abs(innerHeight - lastH) < 160 && matchMedia('(pointer: coarse)').matches) { G.V = innerHeight; dirty = true; kick(); resizeHooks.forEach(f => f(true)); return; }
    lastW = innerWidth; lastH = innerHeight; resizeHooks.forEach(f => f(false)); rebuild(); }); });
  const resizeHooks = [];
  let navMap = null;
  function washIn() { let w = null; try { w = sessionStorage.getItem('chs-washin'); sessionStorage.removeItem('chs-washin'); } catch (e) {} if (!w) return;
    const layer = wash.querySelector(w === 'heat' ? '.w-heat' : '.w-cool'), other = wash.querySelector(w === 'heat' ? '.w-cool' : '.w-heat'); other.style.opacity = '0'; layer.style.opacity = '1';
    wash.style.visibility = 'visible'; const a = wash.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 900, delay: 120, easing: 'cubic-bezier(.33,.1,.25,1)', fill: 'backwards' }); a.onfinish = () => { wash.style.visibility = 'hidden'; }; }
  function start() {
    wireSwitches(); applySeason(season); washIn();
    rebuild();
    document.fonts && document.fonts.ready.then(() => rebuild());
    addEventListener('load', () => { rebuild();
      if (matchMedia('(pointer: fine)').matches) setTimeout(() => (window.requestIdleCallback || (f => setTimeout(f, 1)))(() => $$('img[loading=lazy]').forEach(im => { im.loading = 'eager'; if (im.decode) im.decode().catch(() => {}); })), 1500); });
  }
  return {
    $, $$, clamp, lerp, io3, easeOutCubic, esc, set, mk, mkMulti, mkTorch, torchIn, docTop, splitLines, E_SCRUB, E_OUT, phoneMQ, G, probe,
    get season() { return season; }, setSeason, onSeason: f => hooks.push(f), build: f => builders.push(f), update: f => updaters.push(f), onResize: f => resizeHooks.push(f),
    band: f => { bandPts = f; }, navOnSeason: m => { navMap = m; }, kick: () => { dirty = true; kick(); }, rebuild, start, get M() { return M; }, HAS_ST,
  };
})();
