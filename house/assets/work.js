/* The work gallery: kinds of work in this season's order, one kind open at a time: a featured job, then job by job,
   then the ask (Call and Book with that kind chosen). Captions are written from each photo (see work/captions.json). */
(() => {
const H = window.HOUSE, { $, $$, esc, E_OUT } = H;
const K = window.__KINDS, ORDER = window.__ORDER, I = '../../img/';
const kindsEl = $('#kinds'), body = $('#galBody');
let cur = new URLSearchParams(location.search).get('kind');
if (!K[cur]) cur = ORDER[H.season][0];
const PHONE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>';
const ARR = '<svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
function paintKinds() {
  kindsEl.innerHTML = ORDER[H.season].map(k => `<button class="kind" role="tab" type="button" id="k-${k}" aria-selected="${k === cur}" aria-controls="gal" data-k="${k}" tabindex="${k === cur ? 0 : -1}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${K[k].icon}</svg><span><b>${esc(K[k].name)}</b><small>${K[k].jobs.length} jobs</small></span></button>`).join('');
}
const img = (j, cls) => `<img src="${I + j[0]}"${/^r5-job-/.test(j[0]) ? ` srcset="${I}house-${j[0].replace('.webp', '-1200.webp')} 1200w, ${I + j[0]} 2400w" sizes="(max-width: 1080px) 92vw, 50vw"` : ''} alt="${esc(j[6])}" width="${j[1]}" height="${j[2]}" style="object-position:${j[3]}" ${cls || ''}>`;
function paintBody(animate) {
  const k = K[cur], N = k.jobs.length, f = k.jobs[0];
  $('#gal').setAttribute('aria-labelledby', 'k-' + cur);
  body.innerHTML = `<p class="gal__intro">${esc(k.intro)}</p>
    <div class="feat"><div class="feat__ph" id="featPh">${img(f, 'data-settle')}</div><div><p class="eyebrow">Featured job</p><h2>${esc(f[4])}</h2><p>${esc(f[5])}</p><span class="pos">01 / ${String(N).padStart(2, '0')}</span><a class="tlink" href="../book/" data-book data-need="${k.need}">Ask about ${esc(k.name.toLowerCase())}</a></div></div>
    <div class="jobs2">${k.jobs.slice(1).map((j, i) => `<article class="job"><div class="job__ph" data-iris="20px">${img(j, 'loading="lazy" data-settle')}</div><div><h3>${esc(j[4])}</h3><p>${esc(j[5])}</p><span class="pos">${String(i + 2).padStart(2, '0')} / ${String(N).padStart(2, '0')}</span></div></article>`).join('')}</div>
    <div class="ask"><h2>${esc(k.ask)}</h2><p><span class="stars" aria-hidden="true">★★★★★</span> Rated 5.0 by 7 reviewers on Google.</p><div class="acts"><a class="btn btn--call" href="tel:+14752284977">${PHONE}Call</a><a class="btn btn--dark" href="../book/" data-book data-need="${k.need}"><span data-book-label>Book a heating visit</span>${ARR}</a></div></div>`;
  H.paintSeasonBits(); H.rebuild(); wireJobFilm();
  if (animate) { body.classList.remove('in'); void body.offsetWidth; body.classList.add('in');
    const ph = $('#featPh'); ph.animate([{ clipPath: 'inset(46% 46% 46% 46% round 24px)' }, { clipPath: 'inset(0% 0% 0% 0% round 24px)' }], { duration: 1100, easing: E_OUT }); }
}
/* his job films (r5-job-*): once the manifest marks one real (provisional: false), the featured photo of that kind
   becomes the film, scrubbed as it passes. Its start frame is the enhanced still of the same job. Placeholders never show. */
const JOBFILM = { boilers: 'r5-job-boiler', furnaces: 'r5-job-furnace', ac: 'r5-job-condensers', heatpumps: 'r5-job-heatpump', minisplits: 'r5-job-minisplit' };
let jf = null;
function wireJobFilm() {
  jf = null; const name = JOBFILM[cur]; if (!name) return;
  H.manifest().then(m => { const sp = m && m[name]; if (!sp || sp.provisional !== false || !JOBFILM[cur] || JOBFILM[cur] !== name) return;
    const ph = $('#featPh'); if (!ph) return; const cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'; ph.appendChild(cv);
    const f = H.makeFilm(name, sp, false, () => { jf && (jf.dirty = true); H.kick(); }, { step: H.lite ? 2 : 1 }); jf = { f, cv, cx: cv.getContext('2d'), last: '', dirty: true }; /* phones: every 2nd frame, no HD (the condensers set is 16 MB) */
    const r = ph.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d);
    f.load(false, true).then(() => new Promise(res => { if (scrollY > 0) res(); else addEventListener('scroll', res, { once: true, passive: true }); })).then(() => f.load(false)).then(() => { if (!H.lite) f.load(true); }); }); /* coarse until the visitor scrolls */
}
H.frames.push(y => { if (!jf) return; const ph = $('#featPh'); if (!ph) return; const top = H.docTop(ph), h = ph.offsetHeight, V = innerHeight;
  const p = H.clamp((y + V - top) / (V + h)), i = Math.round(p * (jf.f.n - 1)), im = jf.f.near(i), key = i + (im ? im.src : '');
  if (!im || (key === jf.last && !jf.dirty)) return; jf.last = key; jf.dirty = false; jf.cx.clearRect(0, 0, jf.cv.width, jf.cv.height); H.coverInto(jf.cx, im, 0, 0, jf.cv.width, jf.cv.height); });
function open(k, focus) {
  if (!K[k] || k === cur) return; cur = k;
  $$('.kind', kindsEl).forEach(b => { const on = b.dataset.k === k; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
  const y = H.docTop(kindsEl) - 90; if (scrollY > y) scrollTo({ top: y });
  paintBody(true); if (focus) $('#k-' + k).focus();
  history.replaceState(null, '', '?kind=' + k);
}
kindsEl.addEventListener('click', e => { const b = e.target.closest('.kind'); if (b) open(b.dataset.k); });
kindsEl.addEventListener('keydown', e => { const ks = ORDER[H.season], i = ks.indexOf(cur); let n = -1;
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % ks.length; else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i + ks.length - 1) % ks.length; else if (e.key === 'Home') n = 0; else if (e.key === 'End') n = ks.length - 1;
  if (n >= 0) { e.preventDefault(); open(ks[n], true); } });
H.onSeason(() => { paintKinds(); });
H.builders.push(() => { H.G.footTop = H.docTop($('#contact')); });
H.darkAt = line => line > (H.G.footTop || 1e9);
paintKinds(); paintBody(false);
H.start();
})();
