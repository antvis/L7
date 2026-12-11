import { Map } from '@antv/l7';

// Global NPP-VIIRS-like nighttime lights (Version 2), 2024 annual composite.
// Chen, Z.; Yu, B.; et al. "The global NPP-VIIRS-like nighttime light data
// (Version 2) for 1992-2024", Harvard Dataverse, doi:10.7910/DVN/YGIVCD.
// The demo asset is the raw radiance grid pre-colored to a dark-blue ramp
// and downsampled to 1200x600 for a lightweight download.

const map = new Map({
  container: 'map',
  map: { type: 'globe', center: [105, 25], zoom: 1.3 },
});

await map.addLayer({
  id: 'night-lights',
  type: 'bitmap',
  image: '/example-data/night-lights-2024.png',
  bounds: [-180, -90, 180, 90],
});

// [name, longitude, latitude, tier] — tier 1 renders a larger dot and label.
const cities = [
  ['北京', 116.4, 39.9, 1],
  ['上海', 121.47, 31.23, 1],
  ['香港', 114.17, 22.32, 1],
  ['台北', 121.56, 25.03, 2],
  ['东京', 139.69, 35.69, 1],
  ['首尔', 126.98, 37.57, 1],
  ['新加坡', 103.82, 1.35, 1],
  ['曼谷', 100.5, 13.75, 2],
  ['雅加达', 106.85, -6.21, 2],
  ['孟买', 72.88, 19.08, 1],
  ['新德里', 77.21, 28.61, 1],
  ['迪拜', 55.27, 25.2, 2],
  ['莫斯科', 37.62, 55.76, 1],
  ['伊斯坦布尔', 28.98, 41.01, 2],
  ['开罗', 31.24, 30.04, 2],
  ['拉各斯', 3.38, 6.52, 2],
  ['约翰内斯堡', 28.05, -26.2, 2],
  ['伦敦', -0.13, 51.51, 1],
  ['巴黎', 2.35, 48.86, 1],
  ['法兰克福', 8.68, 50.11, 2],
  ['马德里', -3.7, 40.42, 2],
  ['纽约', -74.01, 40.71, 1],
  ['芝加哥', -87.63, 41.88, 2],
  ['洛杉矶', -118.24, 34.05, 1],
  ['旧金山', -122.42, 37.77, 2],
  ['多伦多', -79.38, 43.65, 2],
  ['墨西哥城', -99.13, 19.43, 2],
  ['圣保罗', -46.63, -23.55, 1],
  ['布宜诺斯艾利斯', -58.38, -34.6, 2],
  ['悉尼', 151.21, -33.87, 2],
].map(([name, longitude, latitude, tier]) => ({
  type: 'Feature',
  properties: { name, tier },
  geometry: { type: 'Point', coordinates: [longitude, latitude] },
}));

const cityData = { type: 'FeatureCollection', features: cities };

await map.addLayer({
  id: 'city-dots',
  type: 'point',
  data: cityData,
  getRadius: { field: 'tier', scale: { type: 'ordinal', range: [3.5, 5] } },
  getFillColor: '#ffd98a',
  getStrokeWidth: 1,
  getStrokeColor: '#000000d9',
});

await map.addLayer({
  id: 'city-labels',
  type: 'text',
  data: cityData,
  getText: { field: 'name' },
  getSize: { field: 'tier', scale: { type: 'ordinal', range: [11, 13] } },
  getColor: '#f5efdd',
  outlineColor: '#000000e6',
  getOffset: [0, -12],
  collision: true,
  collisionGroup: 'cities',
});

// Rotate the globe slowly; pause while the user drags or zooms and
// resume a few seconds after the interaction ends.
const rotateSpeed = 0.006; // degrees per millisecond
let rafId = null;
let resumeTimer = null;

function stopRotation() {
  if (rafId) cancelAnimationFrame(rafId);
  rafId = null;
}

function startRotation() {
  if (rafId || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let { longitude } = map.getCamera();
  let last = performance.now();
  const frame = (now) => {
    longitude = ((longitude + (now - last) * rotateSpeed) + 540) % 360 - 180;
    last = now;
    map.setCamera({ longitude });
    rafId = requestAnimationFrame(frame);
  };
  rafId = requestAnimationFrame(frame);
}

function pauseRotation() {
  stopRotation();
  clearTimeout(resumeTimer);
}

function scheduleResume() {
  clearTimeout(resumeTimer);
  resumeTimer = setTimeout(startRotation, 3000);
}

const container = map.getContainer();
container.addEventListener('pointerdown', () => {
  pauseRotation();
  scheduleResume();
});
container.addEventListener('wheel', () => {
  pauseRotation();
  scheduleResume();
}, { passive: true });

startRotation();
