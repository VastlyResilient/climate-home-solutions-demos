/* =====================================================================================================================
   Variation K, "The house, opened up": every word, photo and review used by the pages, in one place.
   Truth: every fact is from ../../claim-ledger.md (rows in comments); every review sentence is word for word from Google
   (ledger "Reviews"); every caption states only what the photo shows. General know-how lives only on heating/ and cooling/.
   Rule kept by construction: in each season state, no review sentence and no photo appears twice on the home page.
   ===================================================================================================================== */
window.CHS = (() => {
  const IMG = p => (window.CHS_ROOT || '') + '../img/' + p;

  /* ---------- his real job photos (own photos: old site, Google, Yelp, Instagram; ledger "Photos") ----------
     Twelve now use the enhanced stills ../img/r5-job-*.webp (captions from ../../media/flow/jobs-r5.md); A3, A4, H3, M3, X1, X2 have no
     enhanced version yet and keep his original photo or its crop. */
  const JOBS = {
    B1: { src: 'r5-job-boiler-1.webp', small: 'cutaway-r5-job-boiler-1-1200.webp', w: 2179, h: 2400, kind: 'boilers', pos: '50% 40%',
      h3: 'A wall-hung boiler with copper near-boiler piping.', note: 'The pump, separator and expansion tank sit on one clean board, so every part is easy to reach.' },
    B2: { src: 'r5-job-boiler-3.webp', small: 'cutaway-r5-job-boiler-3-1200.webp', w: 1999, h: 2400, kind: 'boilers', pos: '50% 55%',
      h3: 'A gas boiler and manifold in a basement boiler room.', note: 'Each copper supply line has its own yellow valve, so one line can be shut off without touching the others.' },
    B3: { src: 'r5-job-boiler-2.webp', small: 'cutaway-r5-job-boiler-2-1200.webp', w: 1800, h: 2400, kind: 'boilers', pos: '50% 45%',
      h3: 'A Navien wall-hung boiler install.', note: 'Copper runs in tidy lines on a dark board, with two circulator pumps and the venting kept neat.' },
    F1: { src: 'r5-job-furnace-1.webp', small: 'cutaway-r5-job-furnace-1-1200.webp', w: 1800, h: 2400, kind: 'furnaces', pos: '50% 60%',
      h3: 'A Bryant gas furnace with a new galvanized plenum and return.', note: 'The trunk drops square onto the cabinet and the flue leaves cleanly, so warm air goes where it should.' },
    F2: { src: 'furnace-plenum.jpg', w: 750, h: 1000, kind: 'furnaces', pos: '50% 60%',
      h3: 'A furnace with insulated ductwork overhead.', note: 'Wrapped duct carries the air across the basement, so less of the heat you pay for is lost on the way to the rooms.' },
    F3: { src: 'r5-job-furnace-2.webp', small: 'cutaway-r5-job-furnace-2-1200.webp', w: 1223, h: 2400, kind: 'furnaces', pos: '50% 62%',
      h3: 'A Bryant furnace with an insulated supply trunk.', note: 'PVC intake and exhaust run straight up, and the foil-wrapped trunk keeps heat in on its way to the rooms.' },
    F4: { src: 'r5-job-furnace-3.webp', small: 'cutaway-r5-job-furnace-3-1200.webp', w: 1800, h: 2400, kind: 'furnaces', pos: '55% 62%',
      h3: 'A Bryant furnace in a stone-walled basement.', note: 'Duct and venting are hung tight to the ceiling, leaving the floor open and the old basement clean.' },
    A1: { src: 'r5-job-condensers-2.webp', small: 'cutaway-r5-job-condensers-2-1200.webp', w: 1800, h: 2400, kind: 'ac', pos: '50% 72%',
      h3: 'A Bryant condenser on a new pad beside the porch.', note: 'Set level and clear of the railing, with room on every side for the air it needs to breathe.' },
    A2: { src: 'r5-job-condensers-1.webp', small: 'cutaway-r5-job-condensers-1-1200.webp', w: 2043, h: 2400, kind: 'ac', pos: '50% 62%',
      h3: 'Two outdoor condensers set side by side on pads.', note: 'Each has its own line set and disconnect on the wall, so either system can be serviced on its own.' },
    A3: { src: 'cutaway-ac-pad.jpg', w: 360, h: 640, kind: 'ac', pos: '50% 60%',
      h3: 'A condenser set square on its pad.', note: 'Square to the house and off the ground, so rain drains away and the coil stays clean longer.' },
    A4: { src: 'cutaway-ac-gravel.jpg', w: 480, h: 452, kind: 'ac', pos: '50% 50%',
      h3: 'A Bryant condenser on fresh concrete and stone.', note: 'A new pad on a bed of crushed stone keeps the unit level for years and stops weeds growing into the coil.' },
    H1: { src: 'r5-job-heatpump-1.webp', small: 'cutaway-r5-job-heatpump-1-1200.webp', w: 1978, h: 2400, kind: 'heatpumps', pos: '40% 35%',
      h3: 'A two-fan outdoor heat pump behind a protective fence.', note: 'It stands on its own frame with the line set run neatly to the wall, and the fence guards the coil without blocking its air.' },
    H2: { src: 'r5-job-minisplit-2.webp', small: 'cutaway-r5-job-minisplit-2-1200.webp', w: 1350, h: 2400, kind: 'heatpumps', pos: '55% 40%',
      h3: 'An outdoor mini-split unit on a wall bracket.', note: 'Lifted off the walkway, with its line-set cover run straight down to the ground.' },
    H3: { src: 'cutaway-ms-outdoor.jpg', w: 360, h: 476, kind: 'heatpumps', pos: '50% 40%',
      h3: 'A Bosch outdoor unit hung on the siding.', note: 'Mounted clear of snow and leaves, with the lines looped neatly into a cover on the wall.' },
    M1: { src: 'r5-job-minisplit-1.webp', small: 'cutaway-r5-job-minisplit-1-1200.webp', w: 1800, h: 2400, kind: 'minisplits', pos: '50% 30%',
      h3: 'A Mitsubishi ductless wall unit in a green room.', note: 'High on the wall where the air can reach the whole room, with no ductwork cut into the ceiling.' },
    M2: { src: 'r5-job-minisplit-3.webp', small: 'cutaway-r5-job-minisplit-3-1200.webp', w: 2047, h: 2400, kind: 'minisplits', pos: '50% 50%',
      h3: 'A Samsung WindFree ductless wall unit.', note: 'Mounted square under the moulding, with its display easy to read across the room.' },
    M3: { src: 'cutaway-ms-wall.jpg', w: 584, h: 224, kind: 'minisplits', pos: '50% 50%',
      h3: 'A Mitsubishi wall unit, level and tight to the wall.', note: 'No gaps behind the casing and no lines showing in the room, just quiet comfort.' },
    X1: { src: 'before-after-pipes.jpg', w: 1000, h: 872, kind: 'before', pos: '84% 0%',
      h3: 'Corroded boiler piping, before and after.', note: 'Rusted fittings came out and clean new pipe went in, so you get a boiler room you can trust again.' },
    X2: { src: 'cutaway-ba-furnace.jpg', w: 640, h: 528, kind: 'before', pos: '50% 50%',
      h3: 'An old furnace out, a new one in.', note: 'The tired cabinet and its loose duct were replaced with a new furnace and wrapped ductwork.' },
  };
  /* enhanced 2400 px stills (r5-job-*) come with a 1200 px twin for phones and cards; the browser picks by width */
  for (const k in JOBS) { const j = JOBS[k]; j.id = k; j.url = IMG(j.small || j.src); j.srcset = j.small ? `${IMG(j.small)} ${Math.round(j.w * 1200 / Math.max(j.w, j.h))}w, ${IMG(j.src)} ${j.w}w` : ''; }

  /* ---------- Google reviews, word for word (ledger "Reviews"), split into sentences so each is used once per page ---------- */
  const R = {
    P1: ['Paula Pressman', 'Aneudy Tavarez answered his phone on a Saturday and came the next day on a Sunday morning.'],
    P2: ['Paula Pressman', 'The temperature was in the 90s in our house because the air-conditioning broke down.'],
    P3: ['Paula Pressman', 'He was concerned about how hot it was in the house.'],
    P4: ['Paula Pressman', 'He promptly diagnosed and fixed the problem with our air conditioner.'],
    P5: ['Paula Pressman', 'He is professional, knowledgeable and courteous.'],
    P6: ['Paula Pressman', 'His prices were so reasonable.'],
    N1: ['Nora Peck', 'He came that day and had a quote to me within 24 business hours.'],
    N2: ['Nora Peck', 'His pricing was better than the other quotes I got and priced a better unit.'],
    N3: ['Nora Peck', 'When we scheduled the install he came on the day I wanted as scheduled, did all the work he said he was going to do very efficiently.'],
    N4: ['Nora Peck', 'He was very polite and communicative.'],
    N5: ['Nora Peck', "He even fixed some things with my heating unit I wasn't aware of."],
    I1: ['I M', 'Aneudy did a good job installing Bryant unit (furnace, condenser, thermostat, etc) and it looks really good.'],
    I2: ['I M', 'He also promised to stand behind his work.'],
    I3: ['I M', 'He worked through some difficulties and finished on time!'],
    I4: ['I M', 'He also fixed a leak in a boiler in a multi-family building.'],
    J1: ['Jaime Garay', 'My old boiler stopped working suddenly, so I called Aneudy. He came the same day to assess the situation…'],
    J2: ['Jaime Garay', 'The next day, he replaced it. He worked fast and efficiently.'],
    Y1: ['Yabreisy Martinez', 'I recently had a new heating system installed and maintenance done on my machines.'],
    Y2: ['Yabreisy Martinez', 'Aneudy provided an excellent, professional and efficient service.'],
    R1: ['Rosa Hernadez', 'Had AC unit installed for a very reasonable price.'],
    R2: ['Rosa Hernadez', 'Will refer to family and friends.'],
    O1: ['Oscar Quispe', 'Excellent and very professional work, they are very detail-oriented in everything they do'],
    O2: ['Oscar Quispe', 'they solved all the problems I had'],
  };
  /* full reviews for the word-by-word feature (one per season) */
  const FEATURE = {
    heat: { who: 'Yabreisy Martinez', when: 'a year ago', text: 'I recently had a new heating system installed and maintenance done on my machines. Aneudy provided an excellent, professional and efficient service. Highly recommend!' },
    cool: { who: 'Rosa Hernadez', when: 'a year ago', text: 'Had AC unit installed for a very reasonable price. Will refer to family and friends.' },
  };

  /* ---------- "What's going on at home?": the season's needs in customers' words, ordered by ../research/seasonal-intent.md §2.
     book: the booking page's own values (need / system). ---------- */
  const NEEDS = {
    heat: [
      { id: 'no-heat', q: 'No heat this morning. The furnace or boiler stopped.', does: 'Aneudy comes out, finds why it stopped and gets it running, or tells you plainly when it is time for a new one.', r: 'J1', job: 'B2', book: { need: 'No heat or cooling' } },
      { id: 'boiler-leak', q: 'The boiler is leaking.', does: 'He traces the leak to its source and fixes it, in single homes and in multi-family buildings.', r: 'I4', job: 'X1', book: { need: 'Repair', system: 'Boiler' } },
      { id: 'replace-heat', q: 'The old system is dying. I need a replacement.', does: 'New gas or oil furnaces and new boilers, including combi boilers that make your hot water too.', r: 'J2', job: 'B1', book: { need: 'New system estimate' } },
      { id: 'heat-pump', q: 'Oil is so expensive. Is a heat pump worth it?', does: 'A heat pump heats and cools from one outdoor unit. Ask Aneudy whether one makes sense for your house.', r: 'P6', job: 'H3', book: { need: 'Heat pump or mini split', system: 'Heat pump / ductless' } },
      { id: 'cold-room', q: 'One room never warms up.', does: 'A ductless mini split heats just that room, with its own controls and no new ductwork.', r: 'N3', job: 'M2', book: { need: 'Heat pump or mini split', system: 'Heat pump / ductless' } },
      { id: 'thermostat', q: "The heat's on but it's still cold. Is it the thermostat?", does: 'Sometimes it is. He checks the thermostat and the system it runs, then fixes whichever one is at fault.', r: 'O2', job: 'F2', book: { need: 'Thermostat', system: 'Thermostat' } },
    ],
    cool: [
      { id: 'ac-broke', q: "The AC broke and it's 90 in the house.", does: 'Aneudy finds what failed and gets the cold air running again.', r: 'P2', job: 'A1', book: { need: 'No heat or cooling', system: 'Central air' } },
      { id: 'not-cooling', q: "The AC runs but isn't cooling.", does: 'Weak cooling always has a cause, from a dirty coil to a failing part. He tracks it down and fixes it.', r: 'P4', job: 'A3', book: { need: 'Repair', system: 'Central air' } },
      { id: 'come-today', q: 'Can someone come today or Saturday?', does: 'Call or text and say what is going on. The number reaches Aneudy, the owner.', r: 'P3', job: 'H3', book: { need: 'Repair' } },
      { id: 'new-ac', q: 'I need a new AC. What will it cost?', does: 'He looks at the house first, then gives you a price for the system that fits it.', r: 'I1', job: 'A4', book: { need: 'New system estimate', system: 'Central air' } },
      { id: 'ductless', q: 'I want AC in rooms without ducts.', does: 'Ductless mini splits cool one room or several from a small outdoor unit, with no ducts to run.', r: 'N3', job: 'M2', book: { need: 'Heat pump or mini split', system: 'Heat pump / ductless' } },
      { id: 'ac-tuneup', q: 'The AC needs a cleaning or tune-up.', does: 'Cleaning and a check-up before the hot weeks, so small problems are caught early.', r: 'Y1', job: 'F2', book: { need: 'Tune-up', system: 'Central air' } },
    ],
  };

  /* ---------- the cut-away rooms (hotspots). Same rooms both seasons; the words and review follow the season. ---------- */
  const ROOMS = {
    basement:   { room: 'Basement', job: 'F1', r: { heat: 'I3', cool: 'I3' },
      t: { heat: 'Boiler & furnace', cool: 'Furnace & air handler' },
      does: { heat: 'Furnaces and boilers, gas or oil: repaired, tuned up or replaced.', cool: 'The blower downstairs moves your cool air too. He keeps that side clean and running.' },
      book: { heat: { need: 'Repair', system: 'Furnace' }, cool: { need: 'Tune-up', system: 'Central air' } } },
    bedroom:    { room: 'Bedroom', job: 'M1', r: { heat: 'N4', cool: 'O2' },
      t: { heat: 'Ductless mini split', cool: 'Ductless mini split' },
      does: { heat: 'Heat for the room the main system never reaches, with its own remote.', cool: 'Quiet cooling for the hot room upstairs, without new ductwork.' },
      book: { heat: { need: 'Heat pump or mini split', system: 'Heat pump / ductless' }, cool: { need: 'Heat pump or mini split', system: 'Heat pump / ductless' } } },
    outside:    { room: 'Outside', job: 'H1', r: { heat: 'P5', cool: 'P5' },
      t: { heat: 'Heat pump', cool: 'Central air & heat pump' },
      does: { heat: 'A heat pump pulls warmth from outdoor air, even in winter, and brings it inside.', cool: 'Condensers and heat pumps: new installs, replacements and repairs.' },
      book: { heat: { need: 'Repair', system: 'Heat pump / ductless' }, cool: { need: 'Repair', system: 'Central air' } } },
    thermostat: { room: 'Living room', job: 'F3', r: { heat: 'I1', cool: 'Y2' },
      t: { heat: 'Thermostat', cool: 'Thermostat' },
      does: { heat: 'New thermostats, fitted and set up to match the system they run.', cool: 'New thermostats, fitted and set up to match the system they run.' },
      book: { heat: { need: 'Thermostat', system: 'Thermostat' }, cool: { need: 'Thermostat', system: 'Thermostat' } } },
  };

  /* ---------- services scroller (AeroCore), order follows the season ---------- */
  const SERVICES = [
    { id: 'ac', t: 'Air conditioning', d: 'New central air, replacements and repairs for the hottest weeks.', job: 'A2', page: 'cooling/', oh: 6, oc: 1 },
    { id: 'boilers', t: 'Boilers', d: 'Gas and combi boilers, replaced, repaired and kept tight.', job: 'B3', page: 'heating/', oh: 1, oc: 6 },
    { id: 'furnaces', t: 'Furnaces', d: 'Gas and oil furnaces installed, or brought back to life.', job: 'F4', page: 'heating/', oh: 2, oc: 5 },
    { id: 'heatpumps', t: 'Heat pumps', d: 'Warm in January and cool in July from one outdoor unit.', job: 'H2', page: null, oh: 3, oc: 2 },
    { id: 'minisplits', t: 'Ductless mini splits', d: 'Comfort for the rooms your main system misses.', job: 'M3', page: null, oh: 4, oc: 3 },
    { id: 'thermostats', t: 'Thermostats', d: 'The control on the wall, matched to what it runs.', job: null, page: null, oh: 5, oc: 4 },
    { id: 'repairs', t: 'Repairs and upkeep', d: 'Cleaning, tune-ups and fixes for the system you already own.', job: 'X2', page: null, oh: 7, oc: 7 },
  ];

  /* ---------- gallery kinds (work/), order follows the season ---------- */
  const KINDS = [
    { id: 'boilers', t: 'Boilers', intro: 'Hot water heat, piped so it can be read and serviced at a glance.', ask: 'Boiler acting up?', jobs: ['B1', 'B2', 'B3'], book: { need: 'Repair', system: 'Boiler' }, oh: 1, oc: 5 },
    { id: 'furnaces', t: 'Furnaces & ducts', intro: 'Forced-air heat, with the ductwork that decides how evenly it arrives.', ask: 'Furnace on its last legs?', jobs: ['F1', 'F3', 'F4', 'F2'], book: { need: 'Repair', system: 'Furnace' }, oh: 2, oc: 4 },
    { id: 'ac', t: 'AC & condensers', intro: 'Central air outside the house, set level and given room to breathe.', ask: 'Ready for cooler summers?', jobs: ['A1', 'A2', 'A4', 'A3'], book: { need: 'New system estimate', system: 'Central air' }, oh: 4, oc: 1 },
    { id: 'heatpumps', t: 'Heat pumps', intro: 'Outdoor units that heat in winter and cool in summer.', ask: 'Thinking about a heat pump?', jobs: ['H1', 'H2', 'H3'], book: { need: 'Heat pump or mini split', system: 'Heat pump / ductless' }, oh: 3, oc: 2 },
    { id: 'minisplits', t: 'Mini splits', intro: 'Wall units for one room or several, with no ductwork.', ask: 'One room never comfortable?', jobs: ['M1', 'M2', 'M3'], book: { need: 'Heat pump or mini split', system: 'Heat pump / ductless' }, oh: 5, oc: 3 },
    { id: 'before', t: 'Before & after', intro: 'What was there when he arrived, and what he left behind.', ask: 'Got something like the "before"?', jobs: ['X1', 'X2'], book: { need: 'Repair' }, oh: 6, oc: 6 },
  ];

  /* Book links carry the brief's own ids (/book/?need=<id>&season=); book/ turns an id back into its service and system */
  const bookFor = (id, season) => {
    const n = [...NEEDS[season] || [], ...NEEDS.heat, ...NEEDS.cool].find(x => x.id === id); if (n) return n.book;
    if (ROOMS[id]) return ROOMS[id].book[season] || ROOMS[id].book.heat;
    const k = KINDS.find(x => 'work-' + x.id === id); if (k) return k.book;
    return null;
  };
  const bookId = (id, season, root = '') => root + 'book/?need=' + encodeURIComponent(id) + (season ? '&season=' + season : '');
  const bookHref = (b, season, root = '') => {
    const p = new URLSearchParams(); if (b && b.need) p.set('need', b.need); if (b && b.system) p.set('system', b.system); if (season) p.set('season', season);
    return root + 'book/?' + p.toString();
  };
  return { JOBS, R, FEATURE, NEEDS, ROOMS, SERVICES, KINDS, bookHref, bookId, bookFor, PHONE: '(475) 228-4977', TEL: 'tel:+14752284977', SMS: 'sms:+14752284977' };
})();
