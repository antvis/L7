import { Map } from '@antv/l7';

// Tianditu city boundaries (CGCS2000). All electrical facilities and routes are fictional.
const response = await fetch('https://cdn.jsdelivr.net/npm/@lzxue/l7-tianditu-data@0.2.0/provinces/440000/cities.json');
if (!response.ok) throw new Error(`Guangdong GeoJSON: HTTP ${response.status}`);
const cities = await response.json();
const land = new Path2D();
for (const { geometry } of cities.features) {
  for (const ring of geometry.coordinates.flat()) {
    land.moveTo(...ring[0]);
    for (const point of ring) land.lineTo(...point);
    land.closePath();
  }
}
const context = document.createElement('canvas').getContext('2d');
const zh = document.documentElement.lang.startsWith('zh');
const hubs = [
  [110.22,20.50,'南岬'], [110.23,21.24,'湛江'], [110.94,21.73,'茂名'], [111.02,22.38,'高岭'], [111.86,21.94,'阳江'],
  [111.85,22.91,'云浮'], [112.16,22.33,'春山'], [112.50,23.09,'肇庆'], [112.87,22.63,'江门'], [113.23,22.16,'珠海'],
  [113.38,22.55,'中山'], [113.04,23.04,'佛山'], [113.31,23.24,'广州'], [113.75,23.04,'东莞'], [114.03,22.64,'深圳'],
  [114.45,23.11,'惠州'], [113.76,23.44,'荔溪'], [113.05,23.71,'清远'], [112.32,23.86,'绥江'], [111.75,23.31,'西江'],
  [112.34,24.76,'连山'], [113.22,24.21,'英石'], [113.54,24.81,'韶关'], [114.20,25.09,'北岭'], [114.17,24.37,'松泉'],
  [114.76,23.79,'河源'], [115.18,24.43,'龙川'], [115.75,24.16,'兴宁'], [116.13,24.37,'梅州'], [116.63,24.36,'松溪'],
  [116.64,23.72,'潮州'], [116.35,23.56,'揭阳'], [116.68,23.39,'汕头'], [115.97,23.27,'榕江'], [115.42,22.90,'汕尾'],
  [115.16,23.26,'云台'], [114.69,22.83,'大亚'], [112.84,24.47,'瑶山'], [113.61,23.91,'北江'], [112.46,22.06,'海陵'],
];
const stations = hubs.map(([x, y, name], i) => ({
  xy: [x, y], name: zh ? name : `S${i + 1}`, kv: 500, symbol: '500',
}));
const lines = [];
function connect(a, b, kv) {
  // Shared coordinate pairs keep line endpoints attached when a station moves.
  lines.push({
    type: 'Feature', geometry: { type: 'LineString', coordinates: [a.xy, b.xy] },
    properties: { name: `${a.name} — ${b.name}`, kv },
  });
}
for (const path of [
  [0,1,2,4,39,6,8,9,10,11,12,13,14,36,15,35,34,33,31,32,30,29,28,27,26,24,23,22,37,20,18,19,5,3,1],
  [2,3], [4,6,5,7,11,8], [7,18,17,12,16,13,15,25,26], [17,21,22,24,38,16,25,35],
  [21,37], [25,27,31,30], [38,21], [34,36],
]) {
  for (let i = 1; i < path.length; i++) connect(stations[path[i - 1]], stations[path[i]], 500);
}

// Fixed seed. Each group connects locally to one or two nearby stations.
let seed = 42;
function random() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
function cluster(parent, kv, count, spread) {
  const group = [parent];
  for (let i = 0; i < count; i++) {
    const angle = random() * 2 * Math.PI;
    let r = spread * Math.sqrt(random());
    let x, y;
    do {
      if (r < 1e-8) throw new Error(`Check the position of ${parent.name} against the city boundaries`);
      x = parent.xy[0] + r * Math.cos(angle);
      y = parent.xy[1] + r * Math.sin(angle);
      r *= 0.65;
    } while (!context.isPointInPath(land, x, y, 'evenodd'));
    const distance = ({ xy }) => (xy[0] - x) ** 2 + (xy[1] - y) ** 2;
    group.sort((a, b) => distance(a) - distance(b));
    const station = { xy: [x, y], name: `S${stations.length + 1}`, kv, symbol: String(kv) };
    connect(station, group[0], kv);
    if (i && random() < 0.8) connect(station, group[1], kv);
    stations.push(station);
    group.push(station);
  }
}

// 40 × 10 × 5 × 5 = 10,000 sites.
for (const hub of stations.slice()) cluster(hub, 220, 9, 0.47);
for (const site of stations.slice()) cluster(site, 110, 4, 0.16);
for (const site of stations.slice()) cluster(site, 35, 4, 0.065);

const levels = [
  { kv: 35, color: '#fadb14', size: 2.5, width: 0.8, opacity: 0.38 },
  { kv: 110, color: '#ff7a45', size: 6, width: 1.1, opacity: 0.66 },
  { kv: 220, color: '#b37feb', size: 10, width: 1.7, opacity: 0.95 },
  { kv: 500, color: '#ff4d4f', size: 19, width: 2.6, opacity: 1 },
];
const symbols = {
  500: '<circle r="27"/><circle r="17"/><circle r="6" fill="currentColor"/>',
  220: '<circle r="25" stroke-width="7"/><circle r="11" fill="currentColor"/>',
  110: '<circle r="20" stroke-width="15"/><circle r="6" fill="currentColor"/>',
  35: '<circle r="25" fill="currentColor"/>',
  thermal: '<path d="M-23 0H23V23H-23Z" fill="currentColor"/>',
  hydro: '<path d="M-16 -6q8 -8 16 0t16 0 M-16 8q8 -8 16 0t16 0"/>',
  wind: '<path d="M0 -17V0L-15 9M0 0L15 9"/>',
  solar: '<circle r="6"/><path d="M0 -17v4M0 13v4M-17 0h4M13 0h4M-12 -12l3 3M9 9l3 3M-12 12l3 -3M9 -9l3 -3"/>',
  storage: '<path d="M-6 -15V15M-17 0H-6M6 0H17"/><path stroke-width="9" d="M6 -8V8"/>',
};
const plants = ['thermal', 'hydro', 'wind', 'solar', 'storage'];
const names = zh ? ['火电', '水电', '风电', '光伏', '储能'] : ['Thermal', 'Hydro', 'Wind', 'Solar', 'Storage'];
for (let i = 48; i < 400; i += 9) stations[i].symbol = plants[((i - 48) / 9) % plants.length];

// Use the same SVG symbols for the L7 texture atlas, legend and drag preview.
function symbol(key, color) {
  const frame = plants.includes(key) ? '<rect x="-25" y="-25" width="50" height="50" rx="3"/>' : '<circle r="30" stroke="none"/>';
  return `<g color="${color}" fill="#0a0f1a" stroke="currentColor" stroke-width="5">${frame}<g fill="none">${symbols[key]}</g></g>`;
}
const keys = Object.keys(symbols);
const iconMapping = Object.fromEntries(keys.map((key, i) => [key, { x: i * 64, y: 0, width: 64, height: 64 }]));
const atlas = `<svg xmlns="http://www.w3.org/2000/svg" width="${64 * keys.length}" height="64">${keys.map((key, i) =>
  `<g transform="translate(${i * 64 + 32} 32)">${symbol(key, 'white')}</g>`).join('')}</svg>`;
const iconAtlasUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(atlas);
const container = document.getElementById('map');
container.style.background = 'radial-gradient(ellipse at center, #112743, #0a0f1a)';
let drag;
const map = new Map({
  container, map: { type: 'none', wrapLongitude: false },
  tooltip: ({ properties: p }) => drag ? null : `${p.name} · ${p.kv} kV${p.kind ? ' · ' + p.kind : ''}`,
});
await map.ready;
const fitGrid = () => map.fitBounds([[109.63, 20.2], [117.2, 25.55]], { padding: 22 });
fitGrid();
await map.addLayer({
  id: 'guangdong', type: 'polygon', data: cities, fill: '#1b3045', stroke: '#54738c', strokeWidth: 1,
});

const collection = (features) => ({ type: 'FeatureCollection', features });
const layers = {};
const preview = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
preview.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3';
container.append(preview);
function highlight(hit) {
  if (drag) return;
  container.style.cursor = hit ? 'grab' : '';
  preview.replaceChildren();
  if (!hit) return;
  const site = layers[hit.layer.id].find((point) => point.properties.name === hit.properties.name);
  const center = map.project(site.geometry.coordinates);
  preview.innerHTML = `<g transform="translate(${center}) scale(.4)">${symbol(site.properties.symbol, 'white')}</g>`;
}
for (const { kv, color, width, size, opacity } of levels) {
  const edges = lines.filter((line) => line.properties.kv === kv);
  const points = stations.filter((s) => s.kv === kv).map(({ xy, name, symbol }) => ({
    type: 'Feature', geometry: { type: 'Point', coordinates: xy },
    properties: { name, kv, symbol, kind: names[plants.indexOf(symbol)] ?? (zh ? '变电站' : 'Substation') },
  }));
  layers[`lines-${kv}`] = edges;
  layers[`sites-${kv}`] = points;
  await map.addLayer({
    id: `lines-${kv}`, type: 'line', data: collection(edges),
    stroke: color, opacity, strokeWidth: width, pickable: true, hover: { stroke: '#ffffff' },
  });
  await map.addLayer({
    id: `sites-${kv}`, data: collection(points), pickable: true, zIndex: 1, onHover: highlight,
    ...(kv === 35 ? { type: 'point', radius: size / 2, fill: color } : {
      type: 'icon', iconAtlasUrl, iconMapping, iconKey: { field: 'symbol' }, tint: color,
      height: ({ properties }) => plants.includes(properties.symbol) ? 17 : size,
    }),
  });
}
layers.labels = layers['sites-500'];
await map.addLayer({
  id: 'labels', type: 'text', data: collection(layers.labels), zIndex: 2,
  text: { field: 'name' }, fontSize: 12, fontWeight: '600', fill: '#ffffff', haloColor: '#0a0f1a',
  anchor: [0.5, 1], offset: [0, -12], collision: true,
});

const legend = document.createElement('div');
legend.style.cssText = 'position:absolute;right:12px;bottom:26px;z-index:3;padding:10px 12px;background:#091324ed;color:#edf3fa;border:1px solid #31445c;border-radius:6px;font:12px/1.9 system-ui;pointer-events:none';
const legendItem = (key, color, label) =>
  `<span style="display:inline-flex;align-items:center;gap:4px"><svg width="18" height="18" viewBox="-32 -32 64 64" aria-hidden="true">${symbol(key, color)}</svg>${label}</span>`;
const counts = zh
  ? `模拟厂站 ${stations.length.toLocaleString()} · 线路 ${lines.length.toLocaleString()}`
  : `${stations.length.toLocaleString()} sites · ${lines.length.toLocaleString()} lines`;
legend.innerHTML = `<b>${counts}</b><div style="display:grid;grid-template-columns:repeat(2,1fr);gap:0 10px">` +
  levels.slice().reverse().map(({ kv, color }) => legendItem(String(kv), color, `${kv} kV`)).join('') +
  plants.map((key, i) => legendItem(key, '#b37feb', names[i])).join('') + '</div>';
container.append(legend);
await map.addComponent({
  id: 'navigation', type: 'control', position: 'top-right', offsetX: -12, offsetY: 12,
  buttons: ['zoom-in', 'zoom-out', { id: 'fit-grid', label: zh ? '查看全网' : 'Fit grid', icon: '↺', onClick: fitGrid }],
});

// Pointer capture keeps the drag local to this map. Only the preview moves until release.
container.addEventListener('pointerdown', (event) => {
  if (drag || event.button !== 0 || event.target !== container) return;
  const hit = map.pick([event.offsetX * devicePixelRatio, event.offsetY * devicePixelRatio]);
  if (!hit?.layer.id.startsWith('sites-')) return;
  const point = layers[hit.layer.id].find((site) => site.properties.name === hit.properties.name);
  const xy = point.geometry.coordinates;
  const incident = lines.filter((line) => line.geometry.coordinates.includes(xy));
  const release = map.suspendGestures();
  container.setPointerCapture(event.pointerId);
  drag = { id: event.pointerId, xy, incident, release, point, start: [event.offsetX, event.offsetY] };
  container.style.cursor = 'grabbing';
}, true);

container.addEventListener('pointermove', (event) => {
  if (!drag || event.pointerId !== drag.id) return;
  const { xy, start, incident, point } = drag;
  const dx = event.offsetX - start[0], dy = event.offsetY - start[1];
  if (!drag.changed) {
    if (Math.hypot(dx, dy) < 3) return;
    // Remove the originals once, not on every pointer move.
    drag.changed = [];
    for (const [id, features] of Object.entries(layers)) {
      const rest = features.filter((f) => f !== point && !incident.includes(f));
      if (rest.length === features.length) continue;
      drag.changed.push(id);
      void map.setData(id, collection(rest));
    }
  }
  const [x, y] = map.project(xy);
  const end = [x + dx, y + dy];
  drag.position = map.unproject(end);
  const color = levels.find((level) => level.kv === point.properties.kv).color;
  preview.innerHTML = incident.map(({ geometry, properties }) => {
    const [a, b] = geometry.coordinates;
    const [x1, y1] = map.project(a === xy ? b : a);
    const level = levels.find((item) => item.kv === properties.kv);
    return `<line x1="${x1}" y1="${y1}" x2="${end[0]}" y2="${end[1]}" stroke="${level.color}" stroke-width="${level.width}"/>`;
  }).join('') + `<g transform="translate(${end}) scale(.4)">${symbol(point.properties.symbol, color)}</g>`;
});

function finish(event) {
  if (!drag || event.pointerId !== drag.id) return;
  const { xy, position, changed, release } = drag;
  drag = null;
  release();
  container.style.cursor = '';
  preview.replaceChildren();
  if (!changed) return;
  if (event.type === 'pointerup') [xy[0], xy[1]] = position;
  for (const id of changed) void map.setData(id, collection(layers[id]));
}
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) container.addEventListener(type, finish);
