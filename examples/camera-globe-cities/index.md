# U.S. state boundaries on the globe

Explore state boundaries and the city route, or select ↘ to fly from the globe to Chicago in Mercator.

Category: Basemaps
Run online: https://l7.antv.vision/examples/camera-globe-cities/

```js
import { Map } from '@antv/l7';

const chicago = [-87.6298, 41.8781];
const route = [
  [-122.3321, 47.6062], // Seattle
  chicago,
  [-83.0458, 42.3314], // Detroit
  [-78.8784, 42.8864], // Buffalo
  [-71.0589, 42.3601], // Boston
];

const map = new Map({
  container: 'map',
  map: { type: 'globe', center: [-100, 40], zoom: 0.1 },
});

await map.addLayer({
  id: 'satellite',
  type: 'raster-tile',
  // Shipxy maritime chart raster tiles.
  data: 'https://gdtc.shipxy.com/tile.g?l=en&m=d&z={z}&x={x}&y={y}',
});

// U.S. state boundaries and population density from the Leaflet choropleth sample.
const states = await fetch('https://mdn.alipayobjects.com/afts/file/8R98T7u2TpoAAAAARXAAAAgAetugAQFr').then((response) => response.json());
await map.addLayer({
  id: 'us-states',
  type: 'polygon',
  data: states,
  fill: '#39c0d8',
  opacity: 0.28,
});

await map.addLayer({
  id: 'us-state-boundaries',
  type: 'line',
  data: {
    type: 'FeatureCollection',
    features: states.features.map(({ geometry }) => ({
      type: 'Feature',
      geometry: { type: 'MultiLineString', coordinates: geometry.coordinates.flat() },
    })),
  },
  stroke: '#b5eff6',
  strokeWidth: 1,
});

await map.addLayer({
  id: 'lakes',
  type: 'polygon',
  // Natural Earth shoreline polygons for the five North American Great Lakes.
  data: 'https://mdn.alipayobjects.com/afts/file/TdqSTKNXaZgAAAAARnAAAAgAetugAQFr',
  fill: '#52e5f7',
  opacity: 0.32,
});

// GeoNames city locations with names, population counts, and capital flags.
const { features: cities } = await fetch('https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr').then((response) => response.json());
await map.addLayer({
  id: 'cities',
  type: 'point',
  data: {
    type: 'FeatureCollection',
    features: cities.filter(({ properties }) => properties.population >= 250_000),
  },
  radius: 2,
  fill: '#a8d9ed',
});

await map.addLayer({
  id: 'route',
  type: 'arc',
  data: {
    type: 'FeatureCollection',
    features: [{ type: 'Feature', geometry: { type: 'LineString', coordinates: route } }],
  },
  stroke: '#ffd34d',
  strokeWidth: 4,
});

await map.addLayer({
  id: 'stops',
  type: 'point',
  data: {
    type: 'FeatureCollection',
    features: route.map((coordinates) => ({
      type: 'Feature', geometry: { type: 'Point', coordinates },
    })),
  },
  radius: 4,
  fill: '#fff5df',
  stroke: '#143c4b',
  strokeWidth: 0.8,
});

let flight = 0;
const cancelFlight = () => { flight++; };
const container = map.getContainer();
container.addEventListener('pointerdown', cancelFlight, true);
container.addEventListener('wheel', cancelFlight, { capture: true, passive: true });

function animateCamera(target, duration, id, easing) {
  const start = map.getCamera();
  const startedAt = performance.now();
  const longitude = target.longitude - start.longitude;
  const travel = longitude - 360 * Math.round(longitude / 360);
  return new Promise((resolve) => {
    const frame = (now) => {
      if (id !== flight) return resolve(false);
      const t = Math.max(0, Math.min(1, (now - startedAt) / duration));
      const progress = easing(t);
      map.setCamera({
        longitude: start.longitude + travel * progress,
        latitude: start.latitude + (target.latitude - start.latitude) * progress,
        zoom: start.zoom + (target.zoom - start.zoom) * progress,
        bearing: start.bearing * (1 - progress),
        pitch: start.pitch * (1 - progress),
      });
      if (t < 1) requestAnimationFrame(frame);
      else resolve(true);
    };
    requestAnimationFrame(frame);
  });
}

async function flyToChicago() {
  const id = ++flight;
  const [longitude, latitude] = chicago;
  const destination = { longitude, latitude, zoom: 11 };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    map.setProjection('mercator');
    map.setCamera({ ...destination, bearing: 0, pitch: 0 });
    return;
  }
  const fromGlobe = map.getProjection() === 'globe';
  if (fromGlobe) {
    const zoom = Math.max(5, map.getZoom());
    const arrived = await animateCamera({ longitude, latitude, zoom }, 1500, id, (t) => t * t);
    if (!arrived || id !== flight) return;
    // Match the local width in CSS pixels before switching to the planar camera.
    const longitudeStep = 0.01;
    const [x] = map.project(chicago);
    const [eastX] = map.project([longitude + longitudeStep, latitude]);
    const planarZoom = Math.log2((eastX - x) * 360 / (512 * longitudeStep));
    map.setProjection('mercator');
    map.setZoom(planarZoom);
  }
  await animateCamera(destination, 1500, id, fromGlobe ? (t) => t * (2 - t) : (t) => t * t * (3 - 2 * t));
}

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    'zoom-in', 'zoom-out', 'reset-view',
    { id: 'projection', label: 'Switch projection', icon: '⇄', onClick: ({ map }) => {
      cancelFlight();
      map.setProjection(map.getProjection() === 'globe' ? 'mercator' : 'globe');
    } },
    { id: 'fly-to-chicago', label: 'Fly to Chicago', icon: '↘', onClick: () => { void flyToChicago(); } },
  ],
});
```
