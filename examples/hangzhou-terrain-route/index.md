# West Lake Hiking Route · 3D Roadbook

Replay the hiking track from Laoheyunqi to Wushan View by distance on terrain built from a regional satellite image and elevation grid.

Category: Map scenes
Run online: https://l7.antv.vision/examples/hangzhou-terrain-route/

```js
import { Map } from '@antv/l7';

const dataUrl = 'https://cdn.jsdelivr.net/gh/antvis/L7@6bd2d6b92661ba4d17b353fb17e1c7215dd8f4f0/site/public/example-data';
const [{ geometry }, dem] = await Promise.all([
  // West Lake hiking track used for distance-based playback.
  fetch(`${dataUrl}/hangzhou-roadbook-track.geojson`).then((response) => response.json()),
  // WGS84 elevation grid converted from the supplied West Lake DEM.
  fetch('https://mdn.alipayobjects.com/afts/file/rjLHRYNpyV4AAAAAYEAAAAgAetugAQFr').then((response) => response.json()),
]);
const coordinates = geometry.coordinates;
const elevationScale = 3;
const landmarks = [
  { name: 'Laoheyunqi', point: [120.114792, 30.273678] },
  { name: 'North Peak', point: [120.091815, 30.248175] },
  { name: 'Longmen Hill', point: [120.081497, 30.237022] },
  { name: 'Tianzhu Hill', point: [120.087662, 30.221578] },
  { name: 'Shili Langdang', point: [120.092011, 30.21935], left: true },
  { name: 'Wuyun Hill', point: [120.095169, 30.197762] },
  { name: 'Guiren Pavilion', point: [120.121117, 30.213372] },
  { name: 'Phoenix Hill', point: [120.153423, 30.224162] },
  { name: 'Wushan View', point: [120.160842, 30.239147], left: true },
];
const radians = Math.PI / 180;
const interpolate = (a, b, t) => a.map((value, axis) => value + (b[axis] - value) * t);
function mercatorPoint([lng, lat]) {
  const y = Math.log(Math.tan(Math.PI / 4 + lat * radians / 2));
  return [512 * (lng / 360 + 0.5), 512 * (y / (2 * Math.PI) + 0.5)];
}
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
await map.addLayer({
  id: 'terrain',
  type: 'terrain',
  data: dem,
  elevationScale,
  // Regional satellite image converted from the supplied GeoTIFF using the elevation grid bounds.
  image: 'https://mdn.alipayobjects.com/afts/file/qIB7S6veP2EAAAAAgCAAAAgAetugAQFr',
});

const [west, south, east, north] = dem.bounds;
function groundElevation([longitude, latitude]) {
  const column = (longitude - west) / (east - west) * (dem.width - 1);
  const row = (north - latitude) / (north - south) * (dem.height - 1);
  const x = Math.min(Math.floor(column), dem.width - 2);
  const y = Math.min(Math.floor(row), dem.height - 2);
  const u = column - x;
  const v = row - y;
  const index = y * dem.width + x;
  const topLeft = dem.elevations[index];
  const topRight = dem.elevations[index + 1];
  const bottomLeft = dem.elevations[index + dem.width];
  const bottomRight = dem.elevations[index + dem.width + 1];
  // Sample the same triangular faces used by the terrain mesh.
  return u >= v
    ? topLeft + (topRight - topLeft) * u + (bottomRight - topRight) * v
    : topLeft + (bottomLeft - topLeft) * v + (bottomRight - bottomLeft) * u;
}
for (const location of [...samples, ...landmarks]) {
  location.elevation = groundElevation(location.point);
  location.world = mercatorPoint(location.point);
}

const profileWidth = 1000;
const profileHeight = 54;
const elevationCeiling = Math.ceil(Math.max(...samples.map(({ elevation }) => elevation)) / 100) * 100;
const profileX = (distance) => distance / total * profileWidth;
const profileY = (elevation) => profileHeight * (1 - elevation / elevationCeiling);
const profileLine = samples.map(({ distance, elevation }, index) =>
  `${index ? 'L' : 'M'}${profileX(distance).toFixed(1)},${profileY(elevation).toFixed(1)}`).join('');

const container = map.getContainer();
container.insertAdjacentHTML('beforeend', `
  <style>
    #route-overlay { position:absolute; inset:0; width:100%; height:100%; z-index:3; pointer-events:none; }
    #route-overlay path { stroke-linecap:round; stroke-linejoin:round; }
    .route-landmark text { font:600 12px "Source Sans 3",sans-serif; fill:#effaff; stroke:#06182d;
      stroke-width:3px; stroke-linejoin:round; paint-order:stroke; }
    .roadbook { color:#edf7ff; font:13px "Source Sans 3",sans-serif; background:#0d223cf5; border:1px solid #5e93c279;
      border-radius:10px; box-shadow:0 5px 24px #04122655; box-sizing:border-box; }
    .roadbook button { color:inherit; font:inherit; cursor:pointer; padding:6px 10px; border-radius:5px;
      border:1px solid #5583af99; background:#193958; white-space:nowrap; }
    .roadbook button:hover { background:#234c75; }
    .roadbook-view { position:absolute; z-index:4; right:12px; top:12px; padding:5px; display:flex; gap:4px; }
    .roadbook-player { position:absolute; z-index:4; left:12px; top:12px; padding:8px 10px; }
    .roadbook-player strong { display:block; margin-bottom:5px; font-size:15px; }
    .roadbook-actions { display:flex; align-items:center; gap:8px; }
    .roadbook-actions button { background:#69c8ff; color:#0a233b; border-color:#69c8ff; min-width:58px; }
    .roadbook-actions label { display:flex; align-items:center; gap:4px; cursor:pointer; accent-color:#69c8ff; }
    .roadbook-profile { position:absolute; z-index:4; left:12px; right:12px; bottom:24px; padding:6px 10px; }
    .roadbook-profile header { display:flex; justify-content:space-between; gap:6px; margin-bottom:4px; }
    .roadbook-profile output { color:#a7ddff; font-variant-numeric:tabular-nums; }
    .roadbook-chart { display:grid; grid-template-columns:auto minmax(0,1fr); gap:7px; }
    .roadbook-altitude, .roadbook-distance { display:flex; color:#b5ccdf; font-size:10px; line-height:1; }
    .roadbook-altitude { flex-direction:column; justify-content:space-between; text-align:right; height:43px; }
    .roadbook-plot { position:relative; }
    .roadbook-plot svg { display:block; width:100%; height:43px; }
    .roadbook-plot input { position:absolute; inset:0; width:100%; height:43px; margin:0; opacity:0; cursor:ew-resize; }
    .roadbook-plot:focus-within { outline:1px solid #a7ddff; outline-offset:3px; }
    .roadbook-distance { justify-content:space-between; margin-top:3px; }
  </style>
  <svg id="route-overlay" aria-hidden="true">
    <path id="route-outline" fill="none" stroke="#071a36" stroke-width="6"/>
    <path id="route-full" fill="none" stroke="#39aaff" stroke-width="3"/>
    <path id="route-played" fill="none" stroke="#c2f4ff" stroke-width="4"/>
    <circle id="route-start" r="4" fill="#e0f6ff" stroke="#071a36" stroke-width="2"/>
    <circle id="route-end" r="4" fill="#071a36" stroke="#75d0ff" stroke-width="2"/>
    ${landmarks.map(({ name, left }, index) => `
      <g class="route-landmark" id="route-landmark-${index}">
        <path d="M0 0V-16L${left ? -9 : 9} -13L0 -9" fill="#58bfff" stroke="#0a2440" stroke-width="1.4"/>
        <text x="${left ? -12 : 12}" y="-9" text-anchor="${left ? 'end' : 'start'}">${name}</text>
      </g>`).join('')}
    <g id="route-head">
      <defs><clipPath id="route-avatar-clip"><circle cy="-22" r="14"/></clipPath></defs>
      <path d="M-5 -10H5L0 0Z" fill="#75d0ff" stroke="#071a36" stroke-width="1.5"/>
      <circle cy="-22" r="15" fill="#254b6a" stroke="#071a36" stroke-width="4"/>
      <image href="${dataUrl}/hangzhou-roadbook-avatar.webp" x="-14" y="-36" width="28" height="28" clip-path="url(#route-avatar-clip)"/>
      <circle cy="-22" r="14" fill="none" stroke="#75d0ff" stroke-width="2"/>
    </g>
  </svg>
  <div class="roadbook roadbook-view" data-l7-no-gesture>
    <button id="route-rotate" aria-label="Rotate view" type="button">↻</button>
    <button id="route-pitch" type="button">2D</button>
    <button id="route-overview" type="button">Overview</button>
  </div>
  <section class="roadbook roadbook-player" data-l7-no-gesture aria-label="Route playback">
    <strong id="route-name"></strong>
    <div class="roadbook-actions">
      <button id="route-play" type="button"></button>
      <label><input id="route-follow" type="checkbox"> Follow</label>
    </div>
  </section>
  <section class="roadbook roadbook-profile" data-l7-no-gesture aria-label="Elevation profile">
    <header><strong>Elevation profile</strong><output id="route-distance" for="route-progress"></output></header>
    <div class="roadbook-chart">
      <div class="roadbook-altitude"><span>${elevationCeiling} m</span><span>0 m</span></div>
      <div class="roadbook-plot">
        <svg viewBox="0 -2 ${profileWidth} ${profileHeight + 4}" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0H${profileWidth} M0 ${profileHeight / 2}H${profileWidth} M0 ${profileHeight}H${profileWidth}" stroke="#699acd55" vector-effect="non-scaling-stroke"/>
          <path d="${profileLine}V${profileHeight}H0Z" fill="#399dff45"/>
          <path d="${profileLine}" fill="none" stroke="#76caff" stroke-width="1.25" vector-effect="non-scaling-stroke"/>
          <path id="route-profile-cursor" stroke="#e1f7ff" stroke-width="1.5" vector-effect="non-scaling-stroke"/>
        </svg>
        <input id="route-progress" type="range" min="0" max="${Math.ceil(total)}" step="1" value="0"
          aria-label="Route progress">
        <div class="roadbook-distance"><span>0 km</span><span>${(total / 1000).toFixed(2)} km</span></div>
      </div>
    </div>
  </section>
`);
const element = (id) => document.getElementById('route-' + id);
element('name').textContent = 'West Lake hiking route';
const progress = element('progress');
const follow = element('follow');
const play = element('play');
const pitch = element('pitch');
const overview = () => {
  follow.checked = false;
  const side = Math.min(container.clientWidth * 0.12, 64);
  const bottom = Math.min(container.clientHeight * 0.33, 155);
  map.fitBounds(bounds, { padding: [72, side, bottom, side] });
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
let projected = [];
const formatPoint = ([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`;
const setMarker = (id, position) => {
  const marker = element(id);
  marker.setAttribute('visibility', position ? 'visible' : 'hidden');
  if (position) marker.setAttribute('transform', `translate(${formatPoint(position)})`);
};
function project(world, elevation, view) {
  const [x, y] = world;
  const z = (elevation * elevationScale + 2) * view.unitsPerMeter;
  const matrix = view.viewProjectionMatrix;
  const w = matrix[3] * x + matrix[7] * y + matrix[11] * z + matrix[15];
  const clipZ = matrix[2] * x + matrix[6] * y + matrix[10] * z + matrix[14];
  // Skip vertices behind the near plane before dividing by w. Otherwise the
  // SVG connects points on opposite sides of the camera across the map.
  if (w <= 0 || clipZ < -w) return null;
  const clipX = matrix[0] * x + matrix[4] * y + matrix[8] * z + matrix[12];
  const clipY = matrix[1] * x + matrix[5] * y + matrix[9] * z + matrix[13];
  return [(1 + clipX / w) * view.width / (2 * view.dpr), (1 - clipY / w) * view.height / (2 * view.dpr)];
}
function updatePosition() {
  const end = Math.max(1, samples.findIndex((sample) => sample.distance >= distance));
  const a = samples[end - 1];
  const b = samples[end];
  const point = interpolate(a.point, b.point, (distance - a.distance) / (b.distance - a.distance));
  const elevation = groundElevation(point);
  if (viewport) {
    const head = project(mercatorPoint(point), elevation, viewport);
    setMarker('head', head);
    const tail = head && projected[end - 1] ? 'L' + formatPoint(head) : '';
    playedPath.setAttribute('d', routePath.slice(0, pathEnds[end - 1]) + tail);
  }
  const km = `${(distance / 1000).toFixed(2)} / ${(total / 1000).toFixed(2)} km`;
  const status = `${km} · ${Math.round(elevation)} m`;
  element('distance').textContent = status;
  progress.value = Math.round(distance / total * Number(progress.max));
  progress.setAttribute('aria-valuetext', status);
  const x = profileX(distance);
  element('profile-cursor').setAttribute('d', `M${x} 0V${profileHeight}`);
  return point;
}
function seek(next) {
  distance = Math.max(0, Math.min(total, next));
  const point = updatePosition();
  if (follow.checked) map.setCenter(point);
}
function updatePlayButton() {
  play.textContent = frame ? 'Pause' : 'Play';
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
progress.addEventListener('input', () => seek(progress.valueAsNumber / Number(progress.max) * total));
follow.addEventListener('change', () => {
  if (!follow.checked) return;
  const [longitude, latitude] = updatePosition();
  map.setCamera({ zoom: 14, longitude, latitude });
});
element('overview').addEventListener('click', overview);
element('rotate').addEventListener('click', () => map.setBearing((map.getBearing() + 30) % 360));
pitch.addEventListener('click', () => {
  const flat = map.getPitch() === 0;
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
    projected = samples.map(({ world, elevation }) => project(world, elevation, view));
    routePath = '';
    pathEnds = projected.map((point, index) => {
      if (point) routePath += (projected[index - 1] ? 'L' : 'M') + formatPoint(point);
      return routePath.length;
    });
    element('outline').setAttribute('d', routePath);
    fullPath.setAttribute('d', routePath);
    setMarker('start', projected[0]);
    setMarker('end', projected.at(-1));
    landmarks.forEach(({ world, elevation }, index) => {
      setMarker('landmark-' + index, project(world, elevation, view));
    });
    updatePosition();
  },
  pick: () => null,
  destroy() {
    cancelAnimationFrame(frame);
    element('overlay').remove();
  },
});
```
