/* "How your system works" (season site; round 6, 2026-12-11; round 7 the same day: each unit an immersive piece you open by scrolling and turn by dragging).
   Same grammar as ../index.html: entrances cubic-bezier(.16,1,.3,1), scrubbed moves cubic-bezier(.65,0,.35,1), staggers 70-90 ms.
   Scroll is the playhead for every film; nothing is gated behind Reduce Motion. Only transform / opacity / clip-path move. */
(() => {
const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const easeOut = t => 1 - Math.pow(1 - t, 3);
const sm = t => t * t * (3 - 2 * t);
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const root = document.documentElement;
const phoneMQ = matchMedia('(max-width: 860px)');
const E_SCRUB = 'cubic-bezier(.65,0,.35,1)';
const IMG = '../../img/';
const W8 = new Map(); /* last written value per element+property: skip unchanged writes */
const set = (el, prop, v) => { let k = W8.get(el); if (!k) W8.set(el, k = {}); if (k[prop] === v) return; k[prop] = v; el.style[prop] = v; };
const docTop = el => { let y = 0; while (el) { y += el.offsetTop; el = el.offsetParent; } return y; };

/* ---------- menu (phones) ---------- */
const menuBtn = $('#menuBtn'), menu = $('#menu');
const setMenu = open => { menu.classList.toggle('is-open', open); menuBtn.setAttribute('aria-expanded', String(open)); menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  $('.m1', menuBtn).setAttribute('d', open ? 'M6 6l12 12' : 'M4 8h16'); $('.m2', menuBtn).setAttribute('d', open ? 'M18 6L6 18' : 'M4 16h16'); };
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

/* ---------- season: heating season (Oct-Apr) leads with furnace and boiler, cooling season with heat pump and mini split; ?season= overrides ---------- */
const qs = new URLSearchParams(location.search), mo = new Date().getMonth();
const season = qs.get('season') === 'cool' || qs.get('season') === 'heat' ? qs.get('season') : (mo >= 9 || mo <= 3 ? 'heat' : 'cool');
root.dataset.season = season;
if (season === 'cool') {
  const order = ['heatpump', 'minisplit', 'furnace', 'boiler'], box = $('#units'), idx = $('#uidx'), sub = $('#subnav');
  order.forEach((k, i) => { box.appendChild($('#' + k)); const li = $(`li[data-u="${k}"]`, idx); li.style.setProperty('--i', i); idx.appendChild(li); sub.appendChild($(`a[data-u="${k}"]`, sub)); });
}
$$('.unit').forEach((u, i) => { const n = String(i + 1).padStart(2, '0'); $('.u-num', u).textContent = n; $(`#uidx li[data-u="${u.id}"] em`).textContent = n; });

/* Chrome can drop an entrance on a cold load: if a line never started, restart it */
setTimeout(() => $$('.intro h1 .mi, .intro .eyebrow, .intro__lead, .uidx li').forEach(m => { if (!m.getAnimations().length && getComputedStyle(m).opacity !== '1') { m.style.animation = 'none'; void m.offsetWidth; m.style.animation = ''; } }), 160);

/* =====================================================================================================
   PART NOTES. The film's own part list comes from ../../img/r7-u-<unit>-parts.json (round 6: r6-x-<unit>-parts.json; names + centres);
   each name is matched here to one plain line on what the part does (sources in ../NOTES.md and
   ../../../research/hvac-knowledge.md). Until that file exists, the "list" set is shown beside the film.
   ===================================================================================================== */
const NOTES = {
  furnace: {
    list: ['plenum', 'flue', 'inducer', 'exchanger', 'valve', 'burners', 'board', 'blower', 'filter', 'cabinet'],
    rules: [
      ['light', /status light|status lamp|\bled\b|indicator/i, 'Status light', 'Blinks a pattern when something is wrong. Write it down before you call.'],
      ['coil', /a\/c coil|coil box|cased coil|evaporator|\bcoil\b/i, 'A/C coil', 'The indoor half of the air conditioner; the furnace blower moves the air across it.'],
      ['sensor', /flame sensor/i, 'Flame sensor', 'Watches the flame the whole time the burners are on.'],
      ['switch', /pressure switch/i, 'Pressure switch', 'Checks the vent is drawing before any gas flows.'],
      ['plenum', /plenum/i, 'Supply plenum', 'Where the warm air leaves the furnace for your ducts.'],
      ['inducer', /inducer|draft|vent(er)? (fan|motor)/i, 'Draft inducer fan and motor', 'Draws the combustion gases out through the vent pipe.'],
      ['flue', /flue|exhaust|vent|pipe/i, 'Vent pipe connection', 'Carries the combustion gases out of the house.'],
      ['valve', /gas valve|valve/i, 'Gas valve', 'Lets gas reach the burners only when the control says so.'],
      ['exchanger', /exchanger/i, 'Heat exchanger', 'Heats the house air while keeping the combustion gases out of it.'],
      ['burners', /burner|ignit/i, 'Burners and hot-surface igniter', 'Where the gas lights and burns, firing into the heat exchanger.'],
      ['board', /control|board|circuit/i, 'Control board', 'Runs each step of the start-up in order.'],
      ['blower', /blower|circulat|fan|motor/i, 'Blower wheel and motor', 'Moves the house air: in through the filter, out to the ducts.'],
      ['filter', /filter/i, 'Air filter', 'Catches dust before the air reaches the blower.'],
      ['drain', /condensate|drain|trap/i, 'Condensate drain', 'Carries away the water a high-efficiency furnace makes.'],
      ['cabinet', /cabinet|panel|door|casing|cover|case|housing/i, 'Cabinet and doors', 'The outer case that closes in the burners and the blower.'],
    ] },
  boiler: {
    list: ['frame', 'expansion', 'flue', 'burner', 'exchanger', 'plate', 'valves', 'pump', 'board', 'pipework', 'casing'],
    rules: [
      ['frame', /back frame|chassis|wall frame|mounting/i, 'Back frame on the wall', 'Hangs on the wall and holds every part in place.'],
      ['plate', /plate|hot water exchanger|dhw/i, 'Plate heat exchanger (hot water)', 'Hands the heat to your tap water when a hot tap is open.'],
      ['valves', /gas valve and divert|divert/i, 'Gas valve and diverter valve', 'Feed gas to the burner, and send the heat to your taps or to the radiators.'],
      ['pipework', /pipework|isolation/i, 'Pipework and isolation valves', 'Connect the heating loop, gas and water, each with its own shut-off.'],
      ['casing', /front casing|casing|cover|front|cabinet|case|housing/i, 'Front casing and controls', 'The outer case, with the display and buttons you use.'],
      ['relief', /relief/i, 'Relief valve', 'Opens if the pressure ever climbs too high.'],
      ['gauge', /gauge/i, 'Pressure gauge', 'Shows the water pressure in the heating loop.'],
      ['flue', /flue|exhaust|vent/i, 'Flue connection', 'Carries the combustion gases out of the house.'],
      ['fan', /^fan$|combustion fan|fan assembly/i, 'Fan', 'Feeds the burner its air and pushes the exhaust out the flue.'],
      ['burner', /burner|fan|blower|combustion/i, 'Fan and premix burner', 'Mixes gas with air and fires it into the heat exchanger.'],
      ['exchanger', /exchanger/i, 'Heat exchanger', "Where the flame's heat passes into the heating water."],
      ['pump', /pump|circulat/i, 'Circulating pump', 'Keeps the hot water moving out to the radiators and back.'],
      ['expansion', /expansion|vessel|tank/i, 'Expansion vessel', 'Gives the water room to grow as it heats up.'],
      ['board', /control|display|board|electronic|pcb/i, 'Control board', 'Runs heating and hot water, one at a time.'],
    ] },
  heatpump: {
    list: ['guard', 'blade', 'motor', 'top', 'cabinet', 'coil', 'compressor', 'reversing', 'service', 'base'],
    rules: [
      ['guard', /guard|grille|grill/i, 'Fan guard', 'Keeps hands and debris out of the fan.'],
      ['blade', /blade/i, 'Fan blade', 'Pulls outdoor air through the coil and out the top.'],
      ['motor', /fan motor|motor/i, 'Fan motor', 'Turns the fan, and stops it during a defrost.'],
      ['spanel', /service panel|access panel|control panel/i, 'Service panel', 'Comes off so a technician can reach the wiring and controls.'],
      ['service', /service valve/i, 'Service valves', 'Where the refrigerant lines connect, and where a technician checks them.'],
      ['reversing', /reversing/i, 'Reversing valve', 'Sets the way the refrigerant flows: heating or cooling.'],
      ['compressor', /compressor/i, 'Compressor', 'The heart of the unit: it pumps the refrigerant around the loop.'],
      ['coil', /coil|fins|exchanger/i, 'Outdoor coil', 'Trades heat with the outdoor air. Winter frost forms here.'],
      ['top', /top panel|top cover|lid/i, 'Top panel', 'Closes the top of the unit around the fan.'],
      ['base', /base|\bpan\b|pad/i, 'Base pan and pad', 'Holds the unit level and up off the ground.'],
      ['fan', /fan/i, 'Fan', 'Pulls outdoor air through the coil.'],
      ['board', /control|board|defrost/i, 'Control board', 'Starts a defrost when frost builds up on the coil.'],
      ['lines', /line|pipe|copper|refrigerant/i, 'Refrigerant lines', 'Carry the refrigerant to and from the coil indoors.'],
      ['cabinet', /cabinet|panel|louv|casing|case|housing/i, 'Louvred cabinet', 'Protects the coil while letting the air through.'],
    ] },
  minisplit: {
    list: ['chassis', 'louvre', 'blower', 'motor', 'coil', 'board', 'filters', 'panel'],
    rules: [
      ['chassis', /chassis|back frame|drain pan/i, 'Back chassis and drain pan', 'Holds the parts; the pan catches the water from the coil for the drain hose.'],
      ['filters', /filter/i, 'Air filters', 'Catch dust from the room air. They lift out and rinse clean.'],
      ['coil', /coil|exchanger|evaporator/i, 'Evaporator coil', 'Heats or cools the air passing through it.'],
      ['motor', /fan motor|motor/i, 'Fan motor', 'Turns the blower wheel.'],
      ['blower', /blower|wheel|fan/i, 'Blower wheel', 'Draws the room air through the unit and pushes it back out.'],
      ['louvre', /louv|vane|flap|deflector/i, 'Air louvre', 'Steers where the air goes.'],
      ['board', /control|board|display|pcb|electronic/i, 'Control board', 'Runs the unit and lights the status lamp.'],
      ['drain', /drain|\bpan\b|condensate|hose/i, 'Drain hose', 'Carries the water from the coil outside.'],
      ['outdoor', /outdoor|compressor|condens/i, 'Outdoor unit', 'Moves the heat in or out, and defrosts in winter.'],
      ['lines', /line|pipe|copper|refrigerant/i, 'Refrigerant lines', 'Carry the refrigerant between the wall unit and outdoors.'],
      ['panel', /panel|front|cover|casing|case|housing/i, 'Front panel', 'Lifts up to reach the filters.'],
    ] },
};
const noteFor = (unit, name) => { const r = NOTES[unit].rules.find(r => r[1].test(name)); return r ? r[3] : ''; };
function fillList(u, parts) {
  const items = parts || NOTES[u.key].list.map(k => { const r = NOTES[u.key].rules.find(r => r[0] === k); return { name: r[2], line: r[3] }; });
  u.plist.innerHTML = items.map(p => `<li><span><b>${esc(p.name)}</b>${p.line ? `<span>${esc(p.line)}</span>` : ''}</span></li>`).join('');
}


/* =====================================================================================================
   UNITS (round 7): one pinned stage per system, two films read from ../../img/films-r7.json at runtime.
   1. OPEN  (r7-u-<unit>-open): scrubbed by scroll. The camera eases round while the cabinet opens and the inside starts working.
   2. ORBIT (r7-u-<unit>-orbit, starts on the open film's last frame): continues the scroll, and can be turned either way by
      dragging sideways on the stage (touch-action: pan-y, so a vertical swipe always scrolls), with eased momentum and no snapping,
      or with the arrow keys when the stage has focus.
   Until a unit's r7 open film is real (n > 1), its round 6 exploded film (films-r6.json) plays instead, so the page always works;
   the orbit needs the r7 open film (it starts on its last frame), so until both exist there is nothing to turn and the hint says so.
   ===================================================================================================== */
const OPEN_END = 0.40;            /* the open film plays over the first 40% of the stage's travel */
const ORBIT_START = 0.60, ORBIT_END = 0.96; /* the callouts settle and hold in between; then the orbit film plays with the scroll */
const BAND = 0.035;               /* scrolling back up into the open film after a turn: the turned frame fades into the open film over this band */
const SENS = 0.95;                /* a drag across the whole stage turns through ~1.05 of the orbit film */
const mkFilm = () => ({ spec: null, n: 0, frames: [], loaded: 0, setId: 0, base: 'idle', hd: 'idle', kind: 'd', frame: -1 });
const U = $$('.unit').map(sec => {
  const wrap = $('.u-film', sec), stage = $('.u-stage', sec), can = $('canvas', stage);
  return Object.assign(mkFilm(), { key: sec.dataset.unit, sec, film: wrap, stage, inner: $('.u-in', stage), cam: $('.u-cam', stage), light: $('.u-light', stage),
    hint: $('.u-hint', stage), hintA: $('.u-hint .ha', stage), hintB: $('.u-hint .hb', stage), can, ctx: can.getContext('2d'), calls: $('.u-calls', stage),
    tag: $('.u-tag', stage), block: $('.u-parts', sec), plist: $('.plist', sec), name: '', gen: 0, B: null, endImg: null, endKind: 'd',
    parts: null, partsState: 'idle', co: [], lastKey: '', top: 0, R: 1, H: 1, SW: 1, SH: 1, dpr: 1,
    d: 0, dT: 0, v: 0, p: 0, t: 0, turnable: false, dragging: false, loop: false });
});
U.forEach(u => fillList(u, null));

const fmt = (pat, i) => pat.replace(/%0(\d+)d/, (m, w) => String(i).padStart(+w, '0')).replace('%d', String(i));
const WEBP = new Promise(res => { const t = new Image(); t.onload = () => res(t.width > 0); t.onerror = () => res(false);
  t.src = 'data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA'; });
let useWebp = true, manifest = null, portrait = innerHeight > innerWidth, loading = false;
const probe = { rm: matchMedia('(prefers-reduced-motion: reduce)').matches, draws: 0, worst: 0, units: {} };

const loadImg = src => new Promise(res => { const im = new Image(); im.decoding = 'async'; im.onload = () => (im.decode ? im.decode() : Promise.resolve()).catch(() => {}).then(() => res(im)); im.onerror = () => res(null); im.src = src; });
/* coarse to fine: first and last, every 4th, every 2nd, then the rest (6 in flight). f is the unit itself (open film) or u.B (orbit film) */
async function loadSet(u, f, hd) {
  const id = hd ? f.setId : ++f.setId, sp = f.spec;
  if (!hd) { f.frames = new Array(f.n); f.loaded = 0; }
  const folder = hd ? (portrait ? sp.hd.m : sp.hd.d) : (portrait ? sp.m : sp.d);
  const pat = hd ? sp.hd.pattern : (useWebp && sp.webpPattern ? sp.webpPattern : sp.pattern || 'f%03d.jpg');
  const N = f.n, done = new Set();
  /* the frame on screen first, so an HD swap never shows a lower frame */
  const first = clamp(f.frame, 0, N - 1) | 0;
  for (const st of [N, 4, 2, 1]) {
    const q = []; if (st === N) { q.push(0, N - 1); if (hd) q.unshift(first); } else for (let i = 0; i < N; i += st) q.push(i);
    const todo = q.filter(i => !done.has(i)); todo.forEach(i => done.add(i));
    for (let k = 0; k < todo.length; k += 6) {
      if (id !== f.setId) return false;
      await Promise.all(todo.slice(k, k + 6).map(i => loadImg(IMG + folder + '/' + fmt(pat, i)).then(im => { if (im && id === f.setId) { if (!f.frames[i]) f.loaded++; f.frames[i] = im; u.lastKey = ''; if (f === u && i === N - 1 && !u.endImg) layoutUnit(u); kick(); } })));
    }
  }
  return id === f.setId;
}
const near = (f, i) => { const fr = f.frames; if (fr[i]) return fr[i]; for (let d = 1; d < f.n; d++) { if (fr[i - d]) return fr[i - d]; if (fr[i + d]) return fr[i + d]; } return null; };
function releaseFilm(f) { if (!f || f.base === 'idle') return; f.setId++; f.frames = []; f.loaded = 0; f.base = 'idle'; f.hd = 'idle'; }
function release(u) { if (u.base === 'idle') return; releaseFilm(u); releaseFilm(u.B); u.endImg = null; u.lastKey = ''; }

/* part positions: fractions of the 16:9 exploded end frame. Accepts [{name,x,y}], {parts:[...]}, centre/center:[x,y], cx/cy, optional at (0-1 of the film), m:[x,y] for the phone frame */
function parseParts(j) {
  const arr = Array.isArray(j) ? j : (j && (j.parts || j.items)) || [];
  return arr.map(p => { const c = p.centre || p.center || p.c || p.pos || [p.x ?? p.cx, p.y ?? p.cy];
    const name = String(p.name || p.label || p.part || '').trim(); if (!name || !isFinite(c[0]) || !isFinite(c[1])) return null;
    return { name: name.charAt(0).toUpperCase() + name.slice(1), x: +c[0], y: +c[1], at: isFinite(p.at) ? +p.at : (isFinite(p.frame) && j.n ? p.frame / (j.n - 1) : null), m: Array.isArray(p.m) ? p.m.map(Number) : null, line: p.line || p.note || '' };
  }).filter(Boolean);
}
function wantParts(u) {
  if (u.partsState !== 'idle' || !u.spec) return;
  /* round 7: the parts of the open film's last frame (r7-u-<unit>-parts.json), asked for only once that film is real (no 404s); round 6 as before */
  const sp = u.spec, url = sp.parts ? IMG + sp.parts : u.gen === 7 ? (u.n > 1 ? IMG + 'r7-u-' + u.key + '-parts.json' : null) : (!sp.provisional || (sp.keys && sp.keys.end)) ? IMG + u.name + '-parts.json' : null;
  if (!url) { u.partsState = 'none'; return; }
  u.partsState = 'loading';
  fetch(url, { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).catch(() => null).then(j => {
    const ps = j ? parseParts(j) : [];
    u.partsState = ps.length ? 'done' : 'none';
    if (j && j.phone) u.phone = j.phone;
    /* truth: the sourced line for that part wins; the file's own line is used only for a part with no sourced line */
    if (ps.length) { ps.forEach(p => { const n = noteFor(u.key, p.name); if (n) p.line = n; }); u.parts = ps; buildCallouts(u); fillList(u, ps); layoutUnit(u); }
    showList(u); kick();
  });
}
/* the list sits beside the film when there are no positions yet; on phones it carries the one-line notes */
function showList(u) { const on = !u.parts || phoneMQ.matches; if (u.block.hidden === on) { u.block.hidden = !on; needBuild = true; } }

function buildCallouts(u) {
  u.calls.innerHTML = ''; u.co = u.parts.map((p, i) => {
    const el = document.createElement('div'); el.className = 'co';
    el.innerHTML = `<i class="co__lead"></i><i class="co__dot"></i><div class="co__lab"><b>${esc(p.name)}</b>${p.line ? `<span>${esc(p.line)}</span>` : ''}</div>`;
    u.calls.appendChild(el);
    return { p, i, el, dot: $('.co__dot', el), lead: $('.co__lead', el), lab: $('.co__lab', el), x: 0, y: 0, vis: false, ang: 0, len: 0 };
  });
}

function placeLead(u, c, ax, ay) {
  c.len = Math.hypot(ax - c.x, ay - c.y); c.ang = Math.atan2(ay - c.y, ax - c.x) * 180 / Math.PI;
  c.el.style.transform = `translate(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px)`;
  c.lead.style.width = c.len.toFixed(1) + 'px';
  c.lab.style.left = (c.lx - c.x).toFixed(1) + 'px'; c.lab.style.top = (c.ly - c.y).toFixed(1) + 'px';
  c.el.classList.toggle('dk', lumAt(u, c.lx + c.w / 2, c.ly + c.h / 2) < 0.5);
  W8.delete(c.dot); W8.delete(c.lead); W8.delete(c.lab);
}
function layoutRows(u, on, W, H, top, bot, mg) {
  const ys = on.map(c => c.y).sort((a, b) => a - b), ymid = ys[Math.floor((ys.length - 1) / 2)];
  const up = on.filter(c => c.y <= ymid), dn = on.filter(c => c.y > ymid);
  const yTop = Math.min(...on.map(c => c.y)), yBot = Math.max(...on.map(c => c.y));
  for (const [row, list] of [['t', up], ['b', dn]]) {
    if (!list.length) continue;
    list.forEach(c => { c.lab.style.maxWidth = '200px'; c.w = c.lab.offsetWidth; c.h = c.lab.offsetHeight; });
    const hMax = Math.max(...list.map(c => c.h));
    /* the row sits in the clear band above (or below) the parts, halfway to the frame edge */
    const ly = row === 't' ? Math.max(top, Math.min(yTop - 70 - hMax, (top + yTop - hMax) / 2)) : Math.min(bot - hMax, Math.max(yBot + 60, (yBot + bot - hMax) / 2));
    list.sort((a, b) => a.x - b.x);
    let prev = mg - 18;
    list.forEach(c => { c.lx = Math.max(c.x - c.w / 2, prev + 18); prev = c.lx + c.w; });
    if (prev > W - mg) { let lim = W - mg; for (let k = list.length - 1; k >= 0; k--) { const c = list[k]; c.lx = Math.min(c.lx, lim - c.w); lim = c.lx - 18; } }
    list.forEach(c => {
      c.side = row; c.el.className = 'co ' + row; c.ly = row === 't' ? ly + hMax - c.h : ly;
      placeLead(u, c, c.lx + c.w / 2, row === 't' ? c.ly + c.h + 6 : c.ly - 6);
    });
  }
}
/* cover-fit of an image into the stage, in CSS pixels */
/* the phone frame's window into the 16:9 frame: parts.json "phone" {mode: window|letterbox, x0, w, bandHeight}, or the manifest's mwin [x0, w] */
const phoneWin = u => { const ph = u.phone || (u.spec && u.spec.mwin && { mode: 'window', x0: Array.isArray(u.spec.mwin) ? u.spec.mwin[0] : u.spec.mwin.x, w: Array.isArray(u.spec.mwin) ? u.spec.mwin[1] : u.spec.mwin.w }); return ph && isFinite(ph.x0) && isFinite(ph.w) ? ph : null; };
/* where an image sits on the stage (CSS px). Frames are cover-fitted in their own shape. A 16:9 still on a portrait screen is
   placed as the phone film frames are cut (the same window, or the letterboxed band), so the still and the film line up. */
function coverBox(u, im, kind = 'd') {
  const iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height, W = u.SW, H = u.SH, ph = phoneWin(u);
  if (kind === 'd' && portrait && ph) {
    const ww = ph.w * iw, wh = ph.mode === 'letterbox' && ph.bandHeight ? ih / ph.bandHeight : ih, wx = ph.x0 * iw, wy = (ih - wh) / 2;
    const s = Math.max(W / ww, H / wh); return fitted(u, kind, { s, iw, ih, ox: (W - ww * s) / 2 - wx * s, oy: (H - wh * s) / 2 - wy * s, band: wh > ih });
  }
  /* a letterboxed phone frame (the whole unit in a band, backdrop padded above and below): fit its width, so a phone narrower
     than 9:16 never crops the unit's sides; any gap above and below is the frame's own backdrop colour (edgeFill) */
  if (kind === 'm' && ph && ph.mode === 'letterbox') { const s = W / iw; return fitted(u, kind, { s, iw, ih, ox: 0, oy: (H - ih * s) / 2, band: ih * s < H - 0.5 }); }
  const s = Math.max(W / iw, H / ih); return fitted(u, kind, { s, iw, ih, ox: (W - iw * s) / 2, oy: (H - ih * s) / 2 });
}
/* the film is drawn a touch smaller, anchored at the bottom centre, when its top part would sit under the header and sub-nav */
function fitted(u, kind, b) {
  const k = u.fit && u.fit[kind]; if (!k || k >= 1) return b;
  const W = u.SW, H = u.SH; return { s: b.s * k, iw: b.iw, ih: b.ih, ox: W / 2 + (b.ox - W / 2) * k, oy: H + (b.oy - H) * k, k, band: b.band };
}
/* a part's position as fractions of the image of that kind (the m frames are the phone window) */
function fracFor(u, p, kind) {
  if (kind !== 'm') return [p.x, p.y];
  if (p.m) return p.m;
  const ph = phoneWin(u); if (!ph) return null;
  return [(p.x - ph.x0) / ph.w, ph.mode === 'letterbox' && ph.bandHeight ? 0.5 + (p.y - 0.5) * ph.bandHeight : p.y];
}
function computeFit(u) {
  u.fit = {}; if (!u.parts) return;
  const safe = phoneMQ.matches ? 150 : 168;
  const kinds = [[u.kind, u.frames[0] || near(u, 0)], ['d', u.endImg]];
  for (const [kind, im] of kinds) {
    if (!im || u.fit[kind] !== undefined) continue;
    u.fit[kind] = 1; const b = coverBox(u, im, kind);
    let ymin = Infinity; u.parts.forEach(p => { const f = fracFor(u, p, kind); if (f && f[0] > 0 && f[0] < 1) ymin = Math.min(ymin, b.oy + f[1] * b.ih * b.s); });
    u.fit[kind] = ymin < safe ? Math.max(0.8, (u.SH - safe) / Math.max(1, u.SH - ymin)) : 1;
  }
}
/* where a part (fractions of the 16:9 end frame) lands on screen, for the image actually drawn; null if it can't be known */
function partXY(u, p) {
  const im = u.endImg || near(u, u.n - 1); if (!im) return null;
  const kind = u.endImg ? u.endKind : u.kind, b = coverBox(u, im, kind);
  const f = fracFor(u, p, kind); if (!f) return null; const [fx, fy] = f;
  return { x: b.ox + fx * b.iw * b.s, y: b.oy + fy * b.ih * b.s };
}
/* callouts: a plain point on the part, a hairline leader out to the side, the name and one line. Placed once per layout, never per scroll. */
function layoutUnit(u) {
  computeFit(u); u.lastKey = '';
  if (u.tag) { const r = u.tag.getBoundingClientRect(), sr = u.stage.getBoundingClientRect(); u.tag.classList.toggle('dk', lumAt(u, r.left - sr.left + 60, r.top - sr.top + r.height / 2) < 0.5); }
  /* the hint reads on the first frame (where it shows): light or dark lettering from the frame under it */
  if (u.hint) { const r = u.hint.getBoundingClientRect(), sr = u.stage.getBoundingClientRect(); u.hint.classList.toggle('dk', lumAt(u, u.SW / 2, r.top - sr.top + r.height / 2, true) < 0.5); }
  if (!u.co.length) return;
  const W = u.SW, H = u.SH, ph = phoneMQ.matches, top = ph ? 146 : 160, bot = H - (ph ? 40 : 130), off = ph ? 26 : 56, mg = Math.round(W * 0.045) + 10, gap = ph ? 6 : 12;
  const on = [];
  u.co.forEach(c => {
    const xy = partXY(u, c.p);
    c.ok = !!xy && xy.x > 12 && xy.x < W - 12 && xy.y > top - 20 && xy.y < H - 30;
    c.el.style.display = c.ok ? '' : 'none'; if (!c.ok) return;
    c.x = xy.x; c.y = xy.y; on.push(c);
    $('span', c.lab) && ($('span', c.lab).style.display = ph ? 'none' : '');
    c.lab.style.maxWidth = (ph ? 132 : 220) + 'px';
    c.w = c.lab.offsetWidth; c.h = c.lab.offsetHeight;
  });
  if (!on.length) return;
  const pw = phoneWin(u);
  /* phones, with the unit in a letterboxed band (every round 7 film): numbered points that match the numbered list under the film,
     so no name ever sits on top of the unit on a narrow screen */
  if (ph && pw && pw.mode === 'letterbox') {
    on.forEach(c => { c.el.className = 'co n'; c.dot.textContent = c.i + 1; c.el.style.transform = `translate(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px)`; W8.delete(c.dot); });
    return;
  }
  u.co.forEach(c => { c.dot.textContent = ''; });
  /* half the parts (left to right) label on the left, half on the right */
  const byX = on.slice().sort((a, b) => a.x - b.x), half = Math.ceil(byX.length / 2);
  let L = byX.slice(0, half), R = byX.slice(half);
  const offC = ph ? off : Math.max(off, W * 0.075);
  /* desktop: the columns sit outside the whole unit as the end frame shows it (open doors and panels included), not just outside the points */
  const bx = ph ? null : boxPx(u);
  const edgeOf = (side, list) => side === 'l' ? Math.min(Math.min(...list.map(c => c.x)) - offC, bx ? bx[0] - 30 : Infinity) : Math.max(Math.max(...list.map(c => c.x)) + offC, bx ? bx[1] + 30 : -Infinity);
  const fits = (side, list) => { if (!list.length) return true; const wMax = Math.max(...list.map(c => c.w)), e = edgeOf(side, list); return side === 'l' ? e - wMax >= mg : e + wMax <= W - mg; };
  const stacks = list => list.reduce((a, c) => a + c.h + gap, -gap) <= bot - top;
  if (!ph && !(fits('l', L) && fits('r', R))) {
    /* no room on one side (a unit standing off-centre): every label goes to the side with room, if the column fits */
    if (fits('r', on) && stacks(on)) { L = []; R = on.slice(); }
    else if (fits('l', on) && stacks(on)) { L = on.slice(); R = []; }
    /* a unit spread wide across the frame (no room for side columns): labels sit in a row above and a row below it, on clear backdrop */
    else { layoutRows(u, on, W, H, top, bot, mg); return; }
  }
  for (const [side, list] of [['l', L], ['r', R]]) {
    if (!list.length) continue;
    const wMax = Math.max(...list.map(c => c.w));
    /* a column just outside the unit on this side, if it fits on screen */
    const edge = edgeOf(side, list);
    const column = side === 'l' ? edge - wMax >= mg : edge + wMax <= W - mg;
    list.sort((a, b) => a.y - b.y);
    let prev = top - gap;
    list.forEach(c => { c.ly = Math.max(c.y - 10 - c.h * 0.25, prev + gap); prev = c.ly + c.h; });
    if (prev > bot) { let lim = bot; for (let k = list.length - 1; k >= 0; k--) { const c = list[k]; c.ly = Math.min(c.ly, lim - c.h); lim = c.ly - gap; } }
    list.forEach(c => {
      c.side = side; c.el.className = 'co ' + side;
      c.lx = column ? (side === 'l' ? edge - c.w : edge) : (side === 'l' ? Math.max(mg, c.x - off - c.w) : Math.min(W - mg - c.w, c.x + off));
      /* light or dark lettering, from the brightness of the frame under the label */
      c.el.classList.toggle('dk', lumAt(u, c.lx + c.w / 2, c.ly + c.h / 2) < 0.5);
      const ax = side === 'l' ? c.lx + c.w + 8 : c.lx - 8, ay = c.ly + (ph ? 8 : 9);
      c.len = Math.hypot(ax - c.x, ay - c.y); c.ang = Math.atan2(ay - c.y, ax - c.x) * 180 / Math.PI;
      c.el.style.transform = `translate(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px)`;
      c.lead.style.width = c.len.toFixed(1) + 'px';
      c.lab.style.left = (c.lx - c.x).toFixed(1) + 'px'; c.lab.style.top = (c.ly - c.y).toFixed(1) + 'px';
      W8.delete(c.dot); W8.delete(c.lead); W8.delete(c.lab);
    });
  }
}

/* where the unit stands in the end frame (left and right edge, CSS px on the stage): the outermost columns and rows with real edges
   in a 240 px copy, made once per image. The studio backdrop is smooth, so only the unit has edges. */
const BOX = new WeakMap();
function boxOf(im) {
  let b = BOX.get(im); if (b !== undefined) return b; b = null;
  try {
    const w = 240, h = Math.max(8, Math.round(w * im.naturalHeight / im.naturalWidth)), c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, w, h); const d = x.getImageData(0, 0, w, h).data, g = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) g[i] = (d[i * 4] + d[i * 4 + 1] + d[i * 4 + 2]) / 3;
    const cc = new Uint16Array(w), rc = new Uint16Array(h);
    for (let y = 3; y < h - 3; y++) for (let xx = 3; xx < w - 3; xx++) { const k = y * w + xx; if (Math.abs(g[k + 1] - g[k - 1]) + Math.abs(g[k + w] - g[k - w]) > 16) { cc[xx]++; rc[y]++; } }
    let l = -1, r = -1, t = -1, bt = -1;
    for (let i = 0; i < w; i++) if (cc[i] >= Math.max(3, 0.03 * h)) { if (l < 0) l = i; r = i + 1; }
    for (let i = 0; i < h; i++) if (rc[i] >= Math.max(3, 0.03 * w)) { if (t < 0) t = i; bt = i + 1; }
    if (l >= 0 && t >= 0 && r - l < w * 0.95) b = [l / w, r / w, t / h, bt / h];
  } catch (e) {}
  BOX.set(im, b); return b;
}
function boxPx(u) {
  const im = u.endImg || near(u, u.n - 1); if (!im) return null; const f = boxOf(im); if (!f) return null;
  const b = coverBox(u, im, u.endImg ? u.endKind : u.kind); return [b.ox + f[0] * b.iw * b.s, b.ox + f[1] * b.iw * b.s];
}
/* brightness of the end frame at a screen point (a tiny copy, made once per image) */
const LUM = new WeakMap();
function lumData(im) {
  let L = LUM.get(im);
  if (!L) { try { const c = document.createElement('canvas'); c.width = 96; c.height = Math.max(8, Math.round(96 * (im.naturalHeight / im.naturalWidth))); const x2 = c.getContext('2d', { willReadFrequently: true }); x2.drawImage(im, 0, 0, c.width, c.height); L = { w: c.width, h: c.height, d: x2.getImageData(0, 0, c.width, c.height).data }; } catch (e) { L = { w: 0 }; } LUM.set(im, L); }
  return L;
}
function lumAt(u, x, y, first) {
  const im = first ? (u.frames[0] || near(u, 0)) : (u.endImg || near(u, u.n - 1)); if (!im) return 1;
  const L = lumData(im);
  if (!L.w) return 1;
  const b = coverBox(u, im, u.endImg && !first ? u.endKind : u.kind), fx = (x - b.ox) / (b.iw * b.s), fy = (y - b.oy) / (b.ih * b.s);
  const cx = clamp(Math.round(fx * L.w), 0, L.w - 1), cy = clamp(Math.round(fy * L.h), 0, L.h - 1); let sum = 0, n = 0;
  for (let yy = Math.max(0, cy - 2); yy <= Math.min(L.h - 1, cy + 2); yy++) for (let xx = Math.max(0, cx - 4); xx <= Math.min(L.w - 1, cx + 4); xx++) { const k = (yy * L.w + xx) * 4; sum += (0.2126 * L.d[k] + 0.7152 * L.d[k + 1] + 0.0722 * L.d[k + 2]) / 255; n++; }
  return n ? sum / n : 1;
}
function sizeUnit(u) {
  u.SW = u.stage.clientWidth; u.SH = u.stage.clientHeight;
  /* the films are 1920 at most (HD layer), so a bigger backing store only costs fill */
  u.dpr = Math.min(devicePixelRatio || 1, 3, 1920 / Math.max(u.SW, u.SH, 1));
  const cw = Math.round(u.SW * u.dpr), chh = Math.round(u.SH * u.dpr);
  if (cw !== u.can.width || chh !== u.can.height) { u.can.width = cw; u.can.height = chh; }
  u.ctx.imageSmoothingEnabled = true; u.ctx.imageSmoothingQuality = 'high'; u.lastKey = '';
  layoutUnit(u);
}
/* the gap round a film drawn smaller (fit) or letterboxed: the frame's own edge colours, read once from the film's first frame */
function edgeFill(u, im) {
  const L = lumData(im); if (!L || !L.w) return;
  const col = y => { const k = (Math.min(L.h - 1, Math.round(y * (L.h - 1))) * L.w + 1) * 4; return `rgb(${L.d[k]},${L.d[k + 1]},${L.d[k + 2]})`; };
  const g = u.ctx.createLinearGradient(0, 0, 0, u.can.height); g.addColorStop(0, col(0)); g.addColorStop(0.5, col(0.5)); g.addColorStop(1, col(1));
  u.ctx.fillStyle = g; u.ctx.fillRect(0, 0, u.can.width, u.can.height);
}
function cover(u, im, alpha = 1, k = 1, kind = u.kind, ref = im) {
  if (!im || alpha <= 0.001) return;
  const b = coverBox(u, im, kind), d = u.can.width / Math.max(1, u.SW), cx = u.SW / 2, cy = u.SH / 2;
  if ((b.k || b.band) && alpha >= 1) edgeFill(u, ref || im);
  const x = cx + (b.ox - cx) * k, y = cy + (b.oy - cy) * k, w = b.iw * b.s * k, h = b.ih * b.s * k;
  u.ctx.globalAlpha = Math.min(1, alpha); u.ctx.drawImage(im, x * d, y * d, w * d, h * d); u.ctx.globalAlpha = 1;
}

/* ---------- depth: a soft contact shadow on the floor under a standing unit (furnace, heat pump), drawn into the same canvas
   as the film so it can never drift from it. One pre-rendered sprite; where it sits comes from FLOOR, measured on each film's
   own frames (frame, centre x, floor y, width as fractions of that frame); a film with no measured row simply has no added shadow. */
const SHADE = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 256; const x = c.getContext('2d');
  const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(74,52,30,0.62)'); g.addColorStop(0.42, 'rgba(74,52,30,0.30)'); g.addColorStop(1, 'rgba(74,52,30,0)');
  x.fillStyle = g; x.fillRect(0, 0, 256, 256); return c; })();
const FLOOR = {
  /* measured on the films' own frames (edge scan of each sampled frame + a visual check; media/flow note in NOTES.md "Round 7").
     Only where the result sat right under the unit: the heat pump's own pad shadow already grounds it, and the boiler and
     mini split hang on a wall. A re-cut film with a different n gets no added shadow until it is measured again. */
  'r7-u-furnace-open': { n: 120,
    d: [[0, 0.49, 0.903, 0.18], [30, 0.4425, 0.903, 0.285], [60, 0.52, 0.903, 0.32], [90, 0.4875, 0.895, 0.285], [119, 0.485, 0.895, 0.28]],
    m: [[0, 0.48, 0.768, 0.39], [30, 0.3625, 0.774, 0.615], [60, 0.5375, 0.774, 0.695], [90, 0.445, 0.771, 0.57], [119, 0.445, 0.771, 0.57]] },
  'r7-u-furnace-orbit': { n: 120,
    d: [[0, 0.485, 0.895, 0.28], [30, 0.47, 0.886, 0.33], [60, 0.48, 0.877, 0.39], [90, 0.4875, 0.877, 0.415], [119, 0.5025, 0.877, 0.445]],
    m: [[0, 0.445, 0.771, 0.57], [30, 0.445, 0.763, 0.74], [60, 0.4375, 0.757, 0.815], [90, 0.465, 0.757, 0.89], [119, 0.4975, 0.757, 0.955]] },
};
function floorAt(f, fi) {
  const T = FLOOR[f.name]; if (!T || T.n !== f.n) return null; const rows = T[f.kind]; if (!rows || !rows.length) return null;
  if (fi <= rows[0][0]) return rows[0]; if (fi >= rows[rows.length - 1][0]) return rows[rows.length - 1];
  for (let k = 1; k < rows.length; k++) if (fi <= rows[k][0]) { const a = rows[k - 1], b = rows[k], q = (fi - a[0]) / (b[0] - a[0]); return [fi, a[1] + (b[1] - a[1]) * q, a[2] + (b[2] - a[2]) * q, a[3] + (b[3] - a[3]) * q]; }
  return null;
}
function drawFloor(u, f, fi) {
  const r = floorAt(f, fi), im = r && near(f, Math.round(fi)); if (!im) return;
  const b = coverBox(u, im, f.kind), d = u.can.width / Math.max(1, u.SW);
  const w = r[3] * b.iw * b.s * 1.12, h = Math.max(8, w * 0.15), cx = b.ox + r[1] * b.iw * b.s, cy = b.oy + r[2] * b.ih * b.s;
  const c = u.ctx; c.globalCompositeOperation = 'multiply'; c.globalAlpha = 0.5;
  c.drawImage(SHADE, (cx - w / 2) * d, (cy - h * 0.5) * d, w * d, h * d);
  c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
}

/* one frame of a film (fractional: neighbouring frames are blended, so the scrub and the turn glide between frames) */
function frameKey(f, fi, a) { const i0 = Math.floor(fi), fr = Math.round((fi - i0) * 16) / 16, A = near(f, i0); return A ? f.name + i0 + '/' + fr + A.src + (f.frames[i0] && f.frames[i0 + 1] ? 1 : 0) + '@' + a : null; }
function drawFilm(u, f, fi, a) {
  const i0 = Math.floor(fi), fr = Math.round((fi - i0) * 16) / 16;
  const A = near(f, i0), B = f.frames[i0] && f.frames[i0 + 1] ? f.frames[i0 + 1] : null, ref = f.frames[0];
  cover(u, A, a, 1, f.kind, ref); if (B && fr > 0) cover(u, B, a * fr, 1, f.kind, ref);
  f.frame = Math.round(fi);
}
/* the stage at travel t (0-1): the open film, then the orbit film at the turn position u.p */
function paintUnit(u, t) {
  let key;
  if (u.n > 1) {
    const O = u.B && u.B.loaded ? u.B : null, jobs = [];
    if (O && t >= OPEN_END) jobs.push([O, u.p * (O.n - 1), 1]);
    else {
      jobs.push([u, clamp(t / OPEN_END) * (u.n - 1), 1]);
      /* scrolled back up after a turn: the turned frame fades into the open film (no jump) */
      if (O && Math.abs(u.d) > 0.0005 && t > OPEN_END - BAND) jobs.push([O, clamp(u.d) * (O.n - 1), Math.round(clamp((t - (OPEN_END - BAND)) / BAND) * 32) / 32]);
    }
    const keys = jobs.map(([f, fi, a]) => frameKey(f, fi, a));
    if (!keys[0]) { if (O && jobs[0][0] === O) { jobs[0] = [u, u.n - 1, 1]; keys[0] = frameKey(u, u.n - 1, 1); } if (!keys[0]) return; }
    key = keys.join('|') + u.can.width;
    if (key === u.lastKey) return;
    u.ctx.clearRect(0, 0, u.can.width, u.can.height);
    jobs.forEach(([f, fi, a], k) => { if (keys[k]) drawFilm(u, f, fi, a); });
    drawFloor(u, jobs[0][0], jobs[0][1]);
  } else {
    const pf = clamp(t / OPEN_END), A = u.frames[0]; if (!A) return;
    if (u.endImg) {
      const a = Math.round(sm(clamp((pf - 0.12) / 0.8)) * 48) / 48; key = 'P' + a + u.can.width;
      if (key === u.lastKey) return;
      u.ctx.clearRect(0, 0, u.can.width, u.can.height); cover(u, A, 1); cover(u, u.endImg, a, 1, u.endKind);
    } else {
      /* a single provisional frame: a slow, steady push so the stage never sits frozen */
      const k = 1 + 0.06 * sm(pf), kq = Math.round(k * 2000) / 2000; key = 'S' + kq + u.can.width;
      if (key === u.lastKey) return;
      u.ctx.clearRect(0, 0, u.can.width, u.can.height); cover(u, A, 1, kq);
    }
    u.frame = 0;
  }
  u.lastKey = key; probe.draws++;
}
/* callouts appear one after another as the open film ends, hold, then fade as the unit turns away from that frame (scroll or drag);
   turned back to it, they return, because they belong to that exact frame */
function paintCalls(u, t) {
  const N = u.co.length; if (!N) return;
  const fade = u.B && u.B.n > 1 && t >= OPEN_END - BAND ? clamp(u.p / 0.1) : 0;
  u.co.forEach((c, i) => {
    if (!c.ok) return;
    const a = u.gen === 6 && c.p.at != null ? Math.max(c.p.at * OPEN_END, 0.02) : OPEN_END - 0.03 + 0.13 * (N > 1 ? i / (N - 1) : 0);
    const k = clamp((t - a) / 0.045), dd = easeOut(clamp(k / 0.5)), l = easeOut(clamp((k - 0.2) / 0.6)), o = clamp((k - 0.45) / 0.55);
    set(c.el, 'opacity', (1 - fade).toFixed(3));
    set(c.dot, 'transform', `scale(${dd.toFixed(3)})`);
    set(c.lead, 'transform', `rotate(${c.ang.toFixed(2)}deg) scaleX(${l.toFixed(3)})`);
    set(c.lab, 'opacity', o.toFixed(3)); set(c.lab, 'transform', o < 1 ? `translateY(${((1 - o) * 8).toFixed(2)}px)` : 'none');
  });
}
/* the quiet hint: "Swipe up to open · drag to turn" as the stage arrives, "Drag to turn" once it is open; gone for good after the first turn */
function paintHint(u, t) {
  if (!u.hint) return;
  const a = 1 - sm(clamp((t - 0.24) / 0.08));
  const b = u.B && u.B.n > 1 ? sm(clamp((t - 0.64) / 0.05)) * (1 - sm(clamp((t - 0.9) / 0.05))) : 0;
  set(u.hintA, 'opacity', a.toFixed(3)); set(u.hintB, 'opacity', b.toFixed(3));
}

/* only the films in view plus the next unit's; the open film, then the orbit, then their HD layers; far films are released */
function pump() {
  if (loading || !manifest) return;
  const y = scrollY, V = innerHeight;
  U.forEach(u => { if (u.spec && (y + 5 * V < u.top || y > u.top + u.film.offsetHeight + 5 * V)) release(u); });
  const cand = U.filter(u => u.spec && y + 2.4 * V > u.top && y < u.top + u.film.offsetHeight + V).sort((a, b) => Math.abs(a.top - y) - Math.abs(b.top - y));
  const slow = navigator.connection && (navigator.connection.saveData || /2g|3g/.test(navigator.connection.effectiveType || ''));
  const hdOK = (u, f) => {
    if (!(f.base === 'done' && f.spec.hd && f.hd === 'idle' && f.n > 1 && !slow && useWebp && !/[?&]hd=0/.test(location.search))) return false;
    const im = f.frames[0], fw = im ? im.naturalWidth : 1280, fh = im ? im.naturalHeight : 720;
    if (Math.max(u.can.width, u.can.height) > Math.max(fw, fh) * 1.1) return true; f.hd = 'skip'; return false; };
  let job = null;
  for (const u of cand) {
    const fs = [u, u.B].filter(f => f && f.spec);
    for (const f of fs) if (!job && f.base === 'idle') job = [u, f, 'base'];
    for (const f of fs) if (!job && hdOK(u, f)) job = [u, f, 'hd'];
    if (job) break;
  }
  if (!job) return;
  const [u, f, what] = job; loading = true; f[what] = 'loading';
  const done = ok => { f[what] = ok ? 'done' : 'idle'; loading = false; u.lastKey = ''; kick(); pump(); };
  if (what === 'hd') { loadSet(u, f, true).then(done); return; }
  if (f !== u) { loadSet(u, f, false).then(done); return; }
  wantParts(u);
  const sp = u.spec, endP = sp.keys && sp.keys.end && u.n === 1 ? sp.keys.end : null;
  if (endP && sp.keys.start) {
    u.kind = 'd'; u.setId++;
    Promise.all([loadImg(IMG + sp.keys.start), loadImg(IMG + endP)]).then(([a, e]) => { u.frames = [a]; u.loaded = a ? 1 : 0; u.endImg = e; u.endKind = 'd'; u.lastKey = ''; layoutUnit(u); done(!!a); });
    return;
  }
  const ends = endP ? loadImg(IMG + endP).then(im => { u.endImg = im; u.endKind = 'd'; u.lastKey = ''; layoutUnit(u); }) : Promise.resolve();
  Promise.all([loadSet(u, u, false), ends]).then(([ok]) => done(ok));
}
const realFilm = s => !!s && (s.n | 0) > 1;
async function startFilms() {
  const get = n => fetch(IMG + n, { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).catch(() => null);
  const [m7, m6] = await Promise.all([get('films-r7.json'), get('films-r6.json')]);
  manifest = m7 || m6; if (!manifest) return;
  useWebp = await WEBP;
  U.forEach(u => {
    const o7 = m7 && m7['r7-u-' + u.key + '-open'], b7 = m7 && m7['r7-u-' + u.key + '-orbit'], x6 = m6 && m6['r6-x-' + u.key];
    let sp = null;
    if (realFilm(o7)) { sp = o7; u.gen = 7; u.name = 'r7-u-' + u.key + '-open';
      if (realFilm(b7)) u.B = Object.assign(mkFilm(), { spec: b7, n: b7.n | 0, name: 'r7-u-' + u.key + '-orbit', kind: portrait ? 'm' : 'd' }); }
    else if (x6) { sp = x6; u.gen = 6; u.name = 'r6-x-' + u.key; }
    else if (o7) { sp = o7; u.gen = 7; u.name = 'r7-u-' + u.key + '-open'; }
    if (!sp) return;
    u.spec = sp; u.n = Math.max(1, sp.n | 0); u.kind = portrait ? 'm' : 'd';
    u.inner.classList.toggle('no-turn', !u.B);
  });
  /* the part files are tiny: read them all now, so the list-or-callouts choice (a layout change) happens at load, never mid-scroll */
  U.forEach(wantParts);
  pump();
}

/* =====================================================================================================
   SCRUBBED SEQUENCES: Web Animations on one document scroll timeline (compositor-driven where ScrollTimeline
   exists; else seeked from the same rAF). Geometry is measured once (load, fonts, resize).
   ===================================================================================================== */
const HAS_ST = typeof ScrollTimeline === 'function';
let tl = null, anims = [], M = 1, needBuild = false;
function play(el, kf) {
  const an = HAS_ST ? el.animate(kf, { timeline: tl, fill: 'both' }) : el.animate(kf, { duration: 1000, fill: 'both' });
  if (!HAS_ST) { an.pause(); an.currentTime = clamp(scrollY / M) * 1000; }
  anims.push(an); return an;
}
function mk(el, from, to, s, e, easing = E_SCRUB) {
  let a = clamp(s / M), b = clamp(e / M);
  if (b - a < 0.0002) { if (b >= 0.9998) a = b - 0.0002; else b = a + 0.0002; }
  return play(el, [{ ...from, offset: 0 }, { ...from, offset: a, easing }, { ...to, offset: b }, { ...to, offset: 1 }]);
}
/* several stops on one property set: [[scroll px, props], ...] */
function mkSeq(el, steps, easing = E_SCRUB) {
  const kf = [{ ...steps[0][1], offset: 0 }]; let prev = 0;
  steps.forEach(([pos, props]) => { const o = Math.max(prev, clamp(pos / M)); prev = o; kf.push({ ...props, offset: o, easing }); });
  kf.push({ ...steps[steps.length - 1][1], offset: 1 });
  return play(el, kf);
}
function splitLines(el) {
  const txt = el._src || (el._src = el.textContent.trim().replace(/\s+/g, ' '));
  el.innerHTML = txt.split(' ').map(w => `<span class="wd">${esc(w)}</span>`).join(' ');
  const lines = []; let cur = [], top = null;
  for (const w of el.children) { const t = w.offsetTop; if (top !== null && Math.abs(t - top) > 3) { lines.push(cur); cur = []; } top = t; cur.push(w.textContent); }
  lines.push(cur);
  el.innerHTML = lines.map(l => `<span class="ml"><span class="mi">${l.map(esc).join(' ')}</span></span>`).join('');
}
const fword = $('#fword'); fword.innerHTML = [...fword.textContent].map(c => c === ' ' ? ' ' : `<span class="ch">${esc(c)}</span>`).join('');
function fitWord() { fword.style.fontSize = ''; const cw = fword.parentElement.clientWidth, sw = fword.scrollWidth; if (sw > cw) fword.style.fontSize = (parseFloat(getComputedStyle(fword).fontSize) * cw / sw * 0.985).toFixed(1) + 'px'; }

const band = $('#band'), foot = $('#contact'), nav = $('#nav'), sub = $('#subnav'), subInd = $('#subInd'), subLinks = $$('a', sub);
const G = {};
function build() {
  anims.forEach(a => a.cancel()); anims = [];
  U.forEach(showList); needBuild = false;
  const V = innerHeight, sc = document.scrollingElement || root;
  M = Math.max(1, sc.scrollHeight - sc.clientHeight);
  if (HAS_ST) tl = new ScrollTimeline({ source: sc, axis: 'block' });
  G.V = V; G.footTop = docTop(foot);

  /* 1. the thermostat band: sky over the first screen, warming to sand by the footer */
  play(band, [{ transform: 'translateY(0%)', offset: 0 }, { transform: 'translateY(-80%)', offset: 1 }]);

  /* 2. headlines rise line by line from their masks; small text follows; hairlines draw */
  /* each line rises as it comes up into the screen, and is fully up by the time a third of it is in view (nothing waits half-hidden on screen) */
  $$('[data-lines]').forEach(h => { splitLines(h);
    $$('.ml', h).forEach(ml => { const lt = docTop(ml), lh = ml.offsetHeight; mk(ml.firstElementChild, { transform: 'translateY(112%)' }, { transform: 'translateY(0%)' }, lt - V - lh * 0.6, lt - V + lh * 0.35); }); });
  $$('[data-rise]').forEach(el => { const top = docTop(el); mk(el, { opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'translateY(0px)' }, top - V * 1.0, top - V * 0.8); });
  $$('[data-draw]').forEach(el => { const top = docTop(el); mk(el, { transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }, top - V * 0.92, top - V * 0.55); });
  /* 3. his job photo irises open from the centre while it settles from 1.08 to 1 */
  $$('[data-iris]').forEach(el => { const top = docTop(el);
    mk(el, { clipPath: 'inset(42% 42% 42% 42% round 24px)' }, { clipPath: 'inset(0% 0% 0% 0% round 24px)' }, top - V * 0.95, top - V * 0.3);
    mk($('img', el), { transform: 'scale(1.08)' }, { transform: 'scale(1)' }, top - V * 0.95, top + el.offsetHeight * 0.3, 'linear'); });

  /* 4. each stage: grows from a rounded window to the full screen as it arrives; steps back (rounded) as it leaves.
     Depth on top of the film's own camera move: the whole picture eases in from a little closer while the unit opens (a dolly),
     holds still while the callouts read, then pushes in slowly as it turns; a warm light drifts across it. 2D transforms and opacity only. */
  U.forEach(u => {
    u.top = docTop(u.film); u.H = u.film.offsetHeight; u.R = Math.max(1, u.H - u.stage.offsetHeight);
    const T = u.top, R = u.R;
    mk(u.stage, { clipPath: 'inset(9% 5% 9% 5% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)' }, T - V * 0.9, T - V * 0.02);
    mk(u.inner, { clipPath: 'inset(0% 0% 0% 0% round 0px)' }, { clipPath: 'inset(5% 4% 5% 4% round 28px)' }, T + R - V * 0.5, T + R + V * 0.15);
    mkSeq(u.cam, [
      /* phones: a smaller dolly, because the 9:16 window already sits close to the unit */
      [T - V * 0.9, { transform: phoneMQ.matches ? 'translate(0px, 1.5%) scale(1.045)' : 'translate(0px, 2.5%) scale(1.09)' }],
      [T + R * OPEN_END * 0.96, { transform: 'translate(0px, 0%) scale(1)' }],
      [T + R * ORBIT_START, { transform: 'translate(0px, 0%) scale(1)' }],
      [T + R * ORBIT_END, { transform: 'translate(0px, -1%) scale(1.04)' }],
      [T + R + V * 0.15, { transform: 'translate(0px, -1.5%) scale(1.055)' }]]);
    mkSeq(u.light, [
      [T - V * 0.6, { transform: 'translateX(-12%)', opacity: 0 }],
      [T + R * OPEN_END, { transform: 'translateX(0%)', opacity: 1 }],
      [T + R * ORBIT_END, { transform: 'translateX(11%)', opacity: 0.55 }]]);
    sizeUnit(u);
  });
  G.units = U.map(u => [docTop(u.sec), docTop(u.sec) + u.sec.offsetHeight]);
  G.subTop = docTop($('.subhold')) - 60;

  /* 5. the wordmark rises letter by letter as you reach the bottom */
  const wTop = docTop(fword), s0 = Math.min(wTop - V, M - 260);
  $$('.ch', fword).forEach((l, i) => mk(l, { transform: 'translateY(105%)' }, { transform: 'translateY(0%)' }, s0 + i * 14, Math.min(M, s0 + 170 + i * 14)));
  sizeLogo();
  window.__unitsG = G;
}

/* ---------- the moving logo in the footer (r5-logo, read from films-r5.json), scrubbed as the footer arrives ---------- */
const lc = $('#logoFilm'), LOGO = { frames: [], n: 0, top: 0, last: '', wanted: false };
function logoWant() {
  if (LOGO.wanted) return; LOGO.wanted = true;
  fetch(IMG + 'films-r5.json', { cache: 'no-cache' }).then(r => r.json()).then(async j => {
    const m = j['r5-logo']; if (!m) return; LOGO.n = m.n;
    const pat = (await WEBP) && m.webpPattern ? m.webpPattern : m.pattern;
    /* phones take every 2nd frame; the 16:9 set suits the wide frame on every width */
    const ks = innerWidth <= 900 ? 2 : 1, order = []; for (const st of [8, 2, 1]) for (let i = 0; i < m.n; i += st * ks) if (!order.includes(i)) order.push(i); if (!order.includes(m.n - 1)) order.push(m.n - 1);
    let k = 0; const next = () => { if (k >= order.length) return; const i = order[k++]; loadImg(IMG + m.d + '/' + fmt(pat, i)).then(im => { if (im) { LOGO.frames[i] = im; LOGO.last = ''; kick(); } next(); }); };
    next(); next(); next();
  }).catch(() => {});
}
function logoDraw(p) {
  if (!LOGO.n) return; const fi = Math.round(clamp(p) * (LOGO.n - 1)); let im = LOGO.frames[fi];
  if (!im) for (let d = 1; d < LOGO.n && !im; d++) im = LOGO.frames[fi - d] || LOGO.frames[fi + d];
  if (!im) return; const key = fi + ':' + (im.src) + lc.width; if (key === LOGO.last) return; LOGO.last = key;
  const x = lc.getContext('2d'), s = Math.max(lc.width / im.naturalWidth, lc.height / im.naturalHeight), w = im.naturalWidth * s, h = im.naturalHeight * s;
  x.drawImage(im, (lc.width - w) / 2, (lc.height - h) * 0.42, w, h); probe.draws++;
}
function sizeLogo() { const r = lc.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); const w = Math.round(r.width * d), h = Math.round(r.height * d); if (w !== lc.width || h !== lc.height) { lc.width = w; lc.height = h; } LOGO.top = docTop(lc); LOGO.last = ''; }

/* ---------- sub-nav: the dark marker moves to the system you're reading ---------- */
let subOn = -2;
function setSub(i) {
  if (i === subOn) return; subOn = i;
  subLinks.forEach((a, k) => { a.classList.toggle('on', k === i); if (k === i) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  if (i < 0) { subInd.style.clipPath = `inset(0 100% 0 0 round 999px)`; return; }
  const a = subLinks[i], W = subInd.offsetWidth, l = a.offsetLeft - subInd.offsetLeft, r = W - (l + a.offsetWidth);
  subInd.style.clipPath = `inset(0 ${Math.max(0, r).toFixed(1)}px 0 ${Math.max(0, l).toFixed(1)}px round 999px)`;
}

/* =====================================================================================================
   TURNING: sideways drag (touch, pen or mouse) or the arrow keys move the orbit film either way. The finger moves a target;
   the picture follows it with a short ease, and on release the target keeps the hand's speed and slows to a stop (momentum).
   Nothing snaps. The turn adds to the scroll's own place in the orbit, so scroll and drag always agree and there is no dead zone.
   ===================================================================================================== */
const orbitS = t => clamp((t - ORBIT_START) / (ORBIT_END - ORBIT_START));
/* keep scroll + turn inside the orbit film; true if the target hit an end */
function clampD(u, s) { const lo = -s, hi = 1 - s; let hit = false; if (u.dT < lo) { u.dT = lo; hit = true; } else if (u.dT > hi) { u.dT = hi; hit = true; } u.d = clamp(u.d, lo, hi); return hit; }
const turnDir = u => (u.B && u.B.spec && u.B.spec.turn === -1) ? -1 : 1;
function setTurn(u, on) { if (u.turnable === on) return; u.turnable = on; u.inner.classList.toggle('can-turn', on); }
const markUsed = () => { if (root.classList.contains('turned')) return; root.classList.add('turned'); try { localStorage.setItem('chs-turned', '1'); } catch (e) {} };
try { if (localStorage.getItem('chs-turned') === '1') root.classList.add('turned'); } catch (e) {}
function run(u) {
  if (u.loop) return; u.loop = true; let last = performance.now();
  const step = now => {
    const dt = Math.min(48, Math.max(1, now - last)); last = now;
    if (!u.dragging && u.v) { u.dT += u.v * dt; u.v *= Math.exp(-dt / 260); if (Math.abs(u.v) < 2e-6) u.v = 0; }
    if (clampD(u, orbitS(u.t)) && !u.dragging) u.v = 0;
    u.d += (u.dT - u.d) * (1 - Math.exp(-dt / 75));
    if (!u.dragging && !u.v && Math.abs(u.dT - u.d) < 2e-4) { u.d = u.dT; u.loop = false; }
    update(); if (u.loop) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
U.forEach(u => {
  const el = u.inner; let P = null;
  el.addEventListener('pointerdown', e => {
    if (!u.turnable || (e.pointerType === 'mouse' && e.button !== 0)) return;
    P = { id: e.pointerId, x: e.clientX, y: e.clientY, lx: e.clientX, on: false, vs: [] };
    if (e.pointerType === 'mouse') e.preventDefault();
  });
  el.addEventListener('pointermove', e => {
    if (!P || e.pointerId !== P.id) return;
    if (!P.on) {
      const dx = e.clientX - P.x, dy = e.clientY - P.y;
      if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) { P = null; return; }
      if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(dy) * 1.1) return;
      P.on = true; P.lx = e.clientX; u.dragging = true; u.v = 0; markUsed(); el.classList.add('is-turning');
      try { el.setPointerCapture(e.pointerId); } catch (er) {}
    }
    const dd = -(e.clientX - P.lx) / (u.SW * SENS) * turnDir(u); P.lx = e.clientX;
    u.dT += dd; clampD(u, orbitS(u.t)); P.vs.push([e.timeStamp, dd]); while (P.vs.length > 1 && e.timeStamp - P.vs[0][0] > 100) P.vs.shift();
    run(u);
  });
  const end = e => {
    if (!P || e.pointerId !== P.id) return;
    if (P.on) {
      /* the hand's speed over its last ~80 ms; a hand that stopped before letting go leaves no momentum */
      const now = e.timeStamp, rec = P.vs.filter(v => now - v[0] <= 80), span = rec.length ? Math.max(16, now - rec[0][0]) : 1;
      u.v = rec.length ? clamp(rec.reduce((s, v) => s + v[1], 0) / span, -0.0028, 0.0028) : 0;
      u.dragging = false; el.classList.remove('is-turning'); run(u);
    }
    P = null;
  };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  /* a touch is first captured by the canvas under the finger; moving the capture to the stage fires (and bubbles) the canvas's lostpointercapture, which is not an end */
  el.addEventListener('lostpointercapture', e => { if (e.target === el) end(e); });
  /* keyboard: with the stage focused, the left and right arrows turn it (up and down still scroll the page) */
  u.stage.addEventListener('keydown', e => {
    if (!u.turnable || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
    e.preventDefault(); markUsed(); u.v = clamp(u.v + (e.key === 'ArrowRight' ? 1 : -1) * 0.0004, -0.002, 0.002); run(u);
  });
});

/* ---------- one update per scroll frame: films, callouts, hint, sub-nav, header, footer logo ---------- */
let lastY = -1, queued = false;
function update(force) {
  queued = false;
  const t0 = performance.now(), y = scrollY, V = G.V || innerHeight;
  if (!HAS_ST && (y !== lastY || force)) { const ct = clamp(y / M) * 1000; for (const a of anims) a.currentTime = ct; }
  for (const u of U) {
    const on = y + V > u.top - V * 0.1 && y < u.top + u.H;
    set(u.stage, 'visibility', on ? 'visible' : 'hidden');
    if (!on) { setTurn(u, false); continue; }
    const t = clamp((y - u.top) / u.R); u.t = t;
    /* back in the open film: the turn is spent (the band above has already faded it out) */
    if (t < OPEN_END - BAND && (u.d || u.dT || u.v) && !u.dragging) { u.d = u.dT = u.v = 0; }
    const s = orbitS(t); clampD(u, s); u.p = clamp(s + u.d);
    setTurn(u, !!(u.B && u.B.n > 1) && t >= OPEN_END - 0.01);
    paintUnit(u, t); paintCalls(u, t); paintHint(u, t);
    probe.units[u.key] = { t: +t.toFixed(3), p: +u.p.toFixed(3), frame: u.frame, orbit: u.B ? u.B.frame : -1, loaded: u.loaded + '/' + u.n + (u.hd === 'done' ? ' hd' : '') + (u.B ? ' + ' + u.B.loaded + '/' + u.B.n + (u.B.hd === 'done' ? ' hd' : '') : ''), parts: u.parts ? u.parts.length : 0, gen: u.gen };
  }
  /* sub-nav: the unit whose block holds the reading line */
  { const line = y + V * 0.42; let k = -1; G.units && G.units.forEach(([a, b], i) => { if (line >= a && line < b) k = i; }); if (k < 0 && G.units && line >= G.units[G.units.length - 1][1]) k = G.units.length - 1; setSub(k); }
  nav.classList.toggle('is-scrolled', y > 8);
  nav.classList.toggle('is-dark', y + 44 > G.footTop);
  if (y + V * 2.5 > LOGO.top) logoWant();
  logoDraw(clamp((y + V - LOGO.top) / (V * 0.85)));
  lastY = y;
  const dt = performance.now() - t0; if (dt > probe.worst) probe.worst = dt;
}
const kick = () => { if (!queued) { queued = true; requestAnimationFrame(() => { if (needBuild) full(); else update(); }); } };
addEventListener('scroll', kick, { passive: true });
let pumpT = 0; addEventListener('scroll', () => { if (!pumpT) pumpT = setTimeout(() => { pumpT = 0; pump(); }, 150); }, { passive: true });

let lastW = innerWidth, lastH = innerHeight;
function full() { fitWord(); build(); W8.clear(); U.forEach(u => { u.lastKey = ''; }); subOn = -2; update(true); }
let rz = 0;
addEventListener('resize', () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => {
  const np = innerHeight > innerWidth;
  if (np !== portrait) { portrait = np; U.forEach(u => { release(u); if (u.spec) u.kind = portrait ? 'm' : 'd'; if (u.B) u.B.kind = u.kind; }); loading = false; }
  /* a phone's toolbar sliding in or out changes the height a little: keep the sequences, just refit the canvases */
  if (innerWidth === lastW && Math.abs(innerHeight - lastH) < 160 && matchMedia('(pointer: coarse)').matches) { U.forEach(sizeUnit); kick(); return; }
  lastW = innerWidth; lastH = innerHeight; full(); pump(); }); });
phoneMQ.addEventListener('change', () => { needBuild = true; kick(); });
full();
document.fonts && document.fonts.ready.then(() => { full(); });
/* the web font can land after the load event and re-wrap the text: whenever the page's height changes, measure again (next frame) */
let lastSH = 0;
new ResizeObserver(() => { const h = document.documentElement.scrollHeight; if (h !== lastSH) { lastSH = h; needBuild = true; kick(); } }).observe(document.body);
addEventListener('load', () => {
  full(); startFilms();
  /* photos load and decode early, so nothing decodes on arrival */
  setTimeout(() => (window.requestIdleCallback || (f => setTimeout(f, 1)))(() => $$('img[loading=lazy]').forEach(im => { im.loading = 'eager'; if (im.decode) im.decode().catch(() => {}); })), 900);
});

/* in-page links: the header and sub-nav are fixed, so land just below them */
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; const id = a.getAttribute('href'); const t = id === '#top' ? null : $(id); if (id !== '#top' && !t) return;
  e.preventDefault(); setMenu(false); scrollTo({ top: id === '#top' ? 0 : Math.max(0, docTop(t) - (t.classList.contains('unit') ? 40 : 70)), behavior: 'smooth' }); });

/* ?probe shows a readout for checking a real phone; never shown to ordinary visitors */
if (/[?&]probe\b/.test(location.search)) {
  const box = document.createElement('div'); box.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:99999;font:600 12px/1.35 ui-monospace,Menlo,monospace;color:#0f0;background:rgba(0,0,0,.78);padding:6px 8px;border-radius:6px;pointer-events:none;white-space:pre';
  document.body.appendChild(box); let lastD = 0, fc = 0, ft = performance.now(), jank = 0, prev = performance.now();
  const loop = t => { fc++; if (t - prev > 34) jank++; prev = t; requestAnimationFrame(loop); }; requestAnimationFrame(loop);
  setInterval(() => { const now = performance.now(), fps = Math.round(fc * 1000 / (now - ft)); fc = 0; ft = now; const d = probe.draws - lastD; lastD = probe.draws;
    box.textContent = `films RUNNING  reduce-motion ${probe.rm ? 'on' : 'off'}  timeline ${HAS_ST ? 'scroll' : 'js'}\n` + Object.entries(probe.units).map(([k, v]) => `${k} r${v.gen} t ${v.t} turn ${v.p} frame ${v.frame}/${v.orbit} loaded ${v.loaded} parts ${v.parts}`).join('\n') + `\nscreen ${fps} fps  draws ${d}/s  slow ${jank}  worst ${probe.worst.toFixed(1)}ms`; }, 1000);
}
window.__units = { probe, U, G, season, OPEN_END, ORBIT_START, ORBIT_END, run, update };
})();
