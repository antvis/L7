# Neon city globe

City population drives the height of glowing radial lines. Hover to highlight borders and click a city label to select it.

Category: Map scenes
Run online: https://l7.antv.vision/examples/scene-neon-globe/

```js
import { Map } from '@antv/l7';

// Color-enhanced 2024 global VIIRS-like night lights image.
const nightImage = 'https://mdn.alipayobjects.com/afts/img/m2iUSYbtpSsAAAAAgBAAAAgAetugAQFr/original';
// Esri World Imagery reprojected to a global equirectangular image.
const satelliteImage = 'https://mdn.alipayobjects.com/afts/img/YDJnQ5n-PSkAAAAAgDAAAAgAetugAQFr/original';
// Country boundaries for the globe outline layer.
const countryUrl = 'https://mdn.alipayobjects.com/afts/file/SNcxQr2D4FIAAAAAgDAAAAgAetugAQFr';
// GeoNames city locations with names, population counts, and capital flags.
const cities = await fetch('https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr').then((response) => response.json());

const starfield = document.createElement('canvas');
starfield.width = 920;
starfield.height = 670;
const sky = starfield.getContext('2d');
let seed = 23;
const random = () => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 0x100000000;
};
for (let i = 0; i < 260; i++) {
  sky.globalAlpha = 0.13 + random() * 0.46;
  sky.fillStyle = '#d5e5ff';
  sky.beginPath();
  sky.arc(random() * starfield.width, random() * starfield.height, 0.35 + random() * 0.8, 0, 2 * Math.PI);
  sky.fill();
}
const container = document.getElementById('map');
container.style.background = `#020409 url(${starfield.toDataURL()}) center / cover`;

const map = new Map({
  container,
  map: {
    type: 'globe', center: [-70, 10], zoom: -0.015, globeOffset: [0, 12],
    atmosphere: { color: '#427eff', thickness: 0.034, opacity: 0.68 },
  },
});

const population = cities.features
  .filter(({ properties }) => properties.population >= 450_000)
  .sort((a, b) => b.properties.population - a.properties.population)
  .slice(0, 175);
const beamRiseDuration = 1400;
await map.addLayer({
  id: 'population-beams',
  type: 'line',
  data: {
    type: 'FeatureCollection',
    features: population.map(({ geometry, properties }) => {
      const [longitude, latitude] = geometry.coordinates;
      const height = 100_000 + 710_000 * Math.sqrt(properties.population / 1_000_000);
      return {
        type: 'Feature', properties,
        geometry: { type: 'LineString', coordinates: [[longitude, latitude, 0], [longitude, latitude, height]] },
      };
    }),
  },
  strokeWidth: 2,
  strokeLinecap: 'round',
  stroke: ({ properties }) => properties.capital ? '#6a7cf6' : '#476cdd',
  strokeEnd: ({ properties }) => properties.capital ? '#ff8bc9' : '#61ffe7',
  glow: { radius: 1.5, opacity: 0.3 },
  transitions: { elevationScale: { from: 0, duration: beamRiseDuration } },
  strokeAnimation: { duration: 2400, delay: beamRiseDuration },
});

const featuredNames = new Set([
  'Vancouver', 'New York City', 'Havana', 'Panama City', 'Quito', 'Rio de Janeiro', 'Santiago', 'Buenos Aires',
  'Paris', 'Madrid', 'Casablanca', 'London', 'Dakar', 'Cairo', 'Singapore', 'Tokyo', 'Shanghai', 'Sydney',
]);
const featuredCities = new globalThis.Map();
for (const city of cities.features) {
  const { name, population } = city.properties;
  if (featuredNames.has(name) && population > (featuredCities.get(name)?.properties.population ?? 0)) {
    featuredCities.set(name, city);
  }
}
const featured = { ...cities, features: [...featuredCities.values()] };
await map.addLayer({
  id: 'city-rings', type: 'point', data: featured,
  radius: 8, fill: '#00000000', strokeWidth: 1.5, stroke: '#86b4ffb3',
  pulse: { duration: 1800, radiusScale: 2.6 },
});
await map.addLayer({
  id: 'city-points', type: 'point', data: featured, radius: 2.7, fill: '#ddffff',
  glow: { radius: 4, opacity: 0.7 },
});

const labelStyle = {
  type: 'text', text: { field: 'name' }, fontSize: 13, fontWeight: '600',
  fill: '#e6f3ff', anchor: [0.5, 1], offset: [0, -11],
  background: { color: '#041225ee', padding: [7, 4], borderRadius: 6 },
  collision: true, collisionGroup: 'cities',
};
let selectedCity;
const selectCity = ({ properties }) => {
  selectedCity = selectedCity === properties.name ? undefined : properties.name;
  return map.updateLayer('selected-city', {
    data: { ...featured, features: featured.features.filter((city) => city.properties.name === selectedCity) },
  });
};
await map.addLayer({ ...labelStyle, id: 'city-labels', data: featured, onClick: selectCity });
await map.addLayer({
  ...labelStyle, id: 'selected-city', data: { ...featured, features: [] },
  collisionPriority: 1, onClick: selectCity,
  background: { ...labelStyle.background, borderColor: '#e6f3ff', borderWidth: 1.5 },
});

await map.addComponent({
  id: 'navigation', type: 'control', position: 'top-right',
  buttons: ['reset-view'],
});

const countryId = ({ properties }) => properties.NAME_CHN ?? properties.NR_C_ID;
void fetch(countryUrl).then(async (response) => {
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  await map.addLayer({
    id: 'countries', type: 'polygon', data: await response.json(),
    zIndex: -1, featureId: countryId, pickable: true,
    fill: '#00194929', stroke: '#557ab14d', strokeWidth: 0.85,
    hover: { fill: '#1550a22b', stroke: '#b7e5ff' },
  });
}).catch((error) => console.warn('Could not load countries', error));

// Fetch each texture before adding it to the shared layer build queue.
for (const { url, ...layer } of [
  { id: 'night-lights', url: nightImage, bounds: [-180, -90, 180, 90], zIndex: -3 },
  {
    id: 'surface-detail', url: satelliteImage, bounds: [-180, -85.05112878, 180, 85.05112878],
    opacity: 0.22, zIndex: -2,
  },
]) {
  void (async () => {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const image = URL.createObjectURL(await response.blob());
    try {
      await map.addLayer({ ...layer, type: 'bitmap', image });
    } finally {
      URL.revokeObjectURL(image);
    }
  })().catch((error) => console.warn(`Could not load ${layer.id}`, error));
}
```
