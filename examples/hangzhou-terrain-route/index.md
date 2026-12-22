# Three Causeways to Jiuxi

Replay the Hangzhou walking route on 3D terrain draped with satellite imagery. Playback follows cumulative distance along the KML route.

Category: Map scenes
Run online: https://l7.antv.vision/examples/hangzhou-terrain-route/

```js
import { Map } from '@antv/l7';

const zh = document.documentElement.lang.startsWith('zh');
// Walking route in Hangzhou converted from the supplied KML track.
const response = await fetch('https://mdn.alipayobjects.com/afts/file/evGdTqmehRcAAAAAQBAAAAgAetugAQFr');
if (!response.ok) throw new Error('Could not load the route.');
const { geometry, properties } = await response.json();
const coordinates = geometry.coordinates;
const radians = Math.PI / 180;
const interpolate = (a, b, t) => a.map((value, axis) => value + (b[axis] - value) * t);
const samples = [{ point: coordinates[0], distance: 0 }];
let total = 0;
for (let i = 1; i < coordinates.length; i++) {
  const a = coordinates[i - 1];
  const b = coordinates[i];
  const sinLat = Math.sin((b[1] - a[1]) * radians / 2);
  const sinLng = Math.sin((b[0] - a[0]) * radians / 2);
  const length = 2 * 6371008.8 * Math.asin(Math.sqrt(sinLat ** 2
    + Math.cos(a[1] * radians) * Math.cos(b[1] * radians) * sinLng ** 2));
  const steps = Math.ceil(length / 30);
  for (let step = 1; step <= steps; step++) {
    const fraction = step / steps;
    samples.push({ point: interpolate(a, b, fraction), distance: total + length * fraction });
  }
  total += length;
}
const lng = coordinates.map((point) => point[0]);
const lat = coordinates.map((point) => point[1]);
const bounds = [[Math.min(...lng), Math.min(...lat)], [Math.max(...lng), Math.max(...lat)]];
const map = new Map({ container: 'map', map: { type: 'none', center: interpolate(...bounds, 0.5) } });
await map.ready;
const terrain = await map.addLayer({
  id: 'terrain',
  type: 'terrain-tile',
  // Mapzen Terrarium RGB tiles that encode terrain elevation.
  data: 'https://elevation-tiles-prod.s3.amazonaws.com/terrarium/{z}/{x}/{y}.png',
  // Geovis satellite imagery tiles draped over the terrain.
  image: 'https://tiles1.geovisearth.com/base/v1/img/{z}/{x}/{y}?format=webp&tmsIds=w&token=b2a0cfc132cd60b61391b9dd63c15711eadb9b38a9943e3f98160d5710aef788',
  maxTileZoom: 15,
});

const container = map.getContainer();
container.insertAdjacentHTML('beforeend', `
  <style>
    #route-overlay { position:absolute; inset:0; width:100%; height:100%; z-index:3; pointer-events:none; }
    #route-overlay path { fill:none; stroke-linecap:round; stroke-linejoin:round; }
    .roadbook { color:#f3f0df; font:14px "Source Sans 3",sans-serif; background:#15241ff2; border:1px solid #82968179;
      border-radius:10px; box-shadow:0 5px 24px #10181155; box-sizing:border-box; }
    .roadbook button { color:inherit; font:inherit; cursor:pointer; padding:6px 10px; border-radius:5px;
      border:1px solid #74897699; background:#34443a; white-space:nowrap; }
    .roadbook button:hover { background:#4c604e; }
    .roadbook-view { position:absolute; z-index:4; right:12px; top:12px; padding:5px; display:flex; gap:4px; }
    .roadbook-player { position:absolute; z-index:4; left:12px; bottom:25px; width:min(345px,calc(100% - 24px)); padding:12px; }
    .roadbook-player strong { font-size:16px; }
    .roadbook-player output { display:block; color:#dfebc6; margin:4px 0; font-variant-numeric:tabular-nums; }
    .roadbook-player input[type=range] { width:100%; accent-color:#d8fb71; margin:4px 0 9px; cursor:pointer; }
    .roadbook-actions { display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
    .roadbook-actions button:first-child { background:#d8fb71; color:#1b2a16; border-color:#d8fb71; min-width:68px; }
    .roadbook-actions label { display:flex; align-items:center; gap:4px; cursor:pointer; accent-color:#d8fb71; }
    @media (max-width:450px) { .roadbook-player { bottom:37px; } }
  </style>
  <svg id="route-overlay" aria-hidden="true">
    <path id="route-outline" stroke="#17231b" stroke-width="8"/>
    <path id="route-full" stroke="#eef4dc" stroke-width="3.5"/>
    <path id="route-played" stroke="#d8fb71" stroke-width="4.5"/>
    <circle id="route-start" r="5.5" fill="#eef4dc" stroke="#18221c" stroke-width="2"/>
    <circle id="route-end" r="6.5" fill="#18221c" stroke="#eef4dc" stroke-width="2"/>
    <circle id="route-head" r="7" fill="#d8fb71" stroke="#18221c" stroke-width="2.5"/>
  </svg>
  <div class="roadbook roadbook-view" data-l7-no-gesture>
    <button id="route-rotate" aria-label="${zh ? '旋转视角' : 'Rotate view'}" type="button">↻</button>
    <button id="route-pitch" type="button">2D</button>
    <button id="route-overview" type="button">${zh ? '全程' : 'Overview'}</button>
  </div>
  <section class="roadbook roadbook-player" data-l7-no-gesture aria-label="${zh ? '路书播放' : 'Route playback'}">
    <strong id="route-name"></strong>
    <output id="route-distance"></output>
    <input id="route-progress" type="range" min="0" max="${total}" step="any" value="0"
      aria-label="${zh ? '路书进度' : 'Route progress'}">
    <div class="roadbook-actions">
      <button id="route-play" type="button"></button>
      <label><input id="route-follow" type="checkbox"> ${zh ? '镜头跟随' : 'Follow'}</label>
    </div>
  </section>
`);
const element = (id) => document.getElementById('route-' + id);
element('name').textContent = zh ? properties.name : 'Three Causeways to Jiuxi';
const progress = element('progress');
const follow = element('follow');
const play = element('play');
const pitch = element('pitch');
const overview = () => {
  follow.checked = false;
  terrain.setElevationScale(1);
  map.fitBounds(bounds, { padding: Math.min(container.clientWidth * 0.28, container.clientHeight / 5, 100) });
  map.setCamera({ bearing: -23, pitch: 47 });
  pitch.textContent = '2D';
};
overview();

let distance = 0;
let frame = 0;
let viewport;
const fullPath = element('full');
const playedPath = element('played');
let routePath = '';
let pathEnds = [];
const formatPoint = ([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`;
const setMarker = (id, [x, y]) => {
  element(id).setAttribute('cx', x);
  element(id).setAttribute('cy', y);
};
const project = (point, view) =>
  terrain.projectOnTerrain(point, map.getPitch() === 0 ? 0 : 2)
  ?? view.project(point).map((value) => value / view.dpr);
function updatePosition() {
  const end = Math.max(1, samples.findIndex((sample) => sample.distance >= distance));
  const a = samples[end - 1];
  const b = samples[end];
  const point = interpolate(a.point, b.point, (distance - a.distance) / (b.distance - a.distance));
  if (viewport) {
    const head = project(point, viewport);
    setMarker('head', head);
    playedPath.setAttribute('d', routePath.slice(0, pathEnds[end - 1]) + 'L' + formatPoint(head));
  }
  const km = `${(distance / 1000).toFixed(2)} / ${(total / 1000).toFixed(2)} km`;
  element('distance').textContent = km;
  progress.value = distance;
  progress.setAttribute('aria-valuetext', km);
  return point;
}
function seek(next) {
  distance = Math.max(0, Math.min(total, next));
  const point = updatePosition();
  if (follow.checked) map.setCenter(point);
}
function updatePlayButton() {
  play.textContent = frame ? (zh ? '暂停' : 'Pause') : (zh ? '播放' : 'Play');
}
play.addEventListener('click', () => {
  if (frame) {
    cancelAnimationFrame(frame);
    frame = 0;
  } else {
    if (distance >= total) seek(0);
    let previous = performance.now();
    const tick = (now) => {
      seek(distance + (now - previous) * total / 45000);
      previous = now;
      frame = distance < total ? requestAnimationFrame(tick) : 0;
      if (!frame) updatePlayButton();
    };
    frame = requestAnimationFrame(tick);
  }
  updatePlayButton();
});
progress.addEventListener('input', () => seek(progress.valueAsNumber));
follow.addEventListener('change', () => {
  if (!follow.checked) return;
  const [longitude, latitude] = updatePosition();
  map.setCamera({ zoom: 14, longitude, latitude });
});
element('overview').addEventListener('click', overview);
element('rotate').addEventListener('click', () => map.setBearing((map.getBearing() + 30) % 360));
pitch.addEventListener('click', () => {
  const flat = map.getPitch() === 0;
  terrain.setElevationScale(flat ? 1 : 0);
  map.setPitch(flat ? 47 : 0);
  pitch.textContent = flat ? '2D' : '3D';
});
updatePlayButton();
await map.addLayer({
  id: 'roadbook',
  visible: true,
  pickable: false,
  build() {},
  draw(_pass, view) {
    viewport = view;
    const projected = samples.map(({ point }) => project(point, view));
    routePath = '';
    pathEnds = projected.map((point, index) => {
      routePath += (index === 0 ? 'M' : 'L') + formatPoint(point);
      return routePath.length;
    });
    element('outline').setAttribute('d', routePath);
    fullPath.setAttribute('d', routePath);
    setMarker('start', projected[0]);
    setMarker('end', projected.at(-1));
    updatePosition();
  },
  pick: () => null,
  destroy() {
    cancelAnimationFrame(frame);
    element('overlay').remove();
  },
});
```
