/* Deep links from this site into the own booking flow. The home page's need picker and the gallery send ?need=<id>
   (and ?season=); book.js reads ?need=<choice>&system=<choice>, so the id is turned into those before book.js runs.
   A short "You picked" line says what came across. Ids live in ../index.html (S.heat.needs, S.cool.needs) and work.js. */
(() => {
  const MAP = {
    'no-heat': ['No heat or cooling', '', 'No heat'],
    'leak': ['Repair', 'Boiler', 'A leaking boiler'],
    'replace': ['Replacement', '', 'Replacing an old heating system'],
    'heat-pump': ['New system quote', 'Heat pump', 'A heat pump'],
    'cold-room': ['Mini split', 'Ductless mini split', 'One cold room'],
    'no-ac': ['No heat or cooling', 'Central air', 'No cooling'],
    'not-cooling': ['Repair', 'Central air', 'A/C running warm'],
    'new-ac': ['New system quote', 'Central air', 'A new A/C'],
    'ductless': ['Mini split', 'Ductless mini split', 'A/C for rooms without ducts'],
    'tune-up': ['Tune-up', 'Central air', 'An A/C cleaning or tune-up'],
    'kind-boilers': ['', 'Boiler', 'Boiler work'],
    'kind-furnaces': ['', 'Furnace', 'Furnace work'],
    'kind-ac': ['New system quote', 'Central air', 'New central air'],
    'kind-heatpumps': ['New system quote', 'Heat pump', 'A heat pump'],
    'kind-minisplits': ['Mini split', 'Ductless mini split', 'A mini split'],
    'kind-beforeafter': ['Repair', '', 'A repair like the before-and-after']
  };
  const qs = new URLSearchParams(location.search), id = qs.get('need'), m = id && MAP[id];
  if (!m) return;
  const out = new URLSearchParams(qs); out.delete('need'); out.delete('system');
  if (m[0]) out.set('need', m[0]); if (m[1]) out.set('system', m[1]);
  history.replaceState(null, '', location.pathname + '?' + out.toString() + location.hash);
  const from = document.getElementById('from'); if (from) { document.getElementById('fromTxt').textContent = m[2] + '. It’s chosen for you below; change anything you like.'; from.hidden = false; }
})();
