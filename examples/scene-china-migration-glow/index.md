# City migration arcs

Explore 6,780 records from the original L7 arc map. Overlapping blue arcs brighten dense corridors, and moving trails trace major outbound routes.

Category: Map scenes
Run online: https://l7.antv.vision/examples/scene-china-migration-glow/

```js
import { Map, tableFromGeoJSON } from '@antv/l7';

const [csv, provinces] = await Promise.all([
  // L7 sample CSV of movement between Chinese cities.
  fetch('https://mdn.alipayobjects.com/afts/file/kZ6rRIMR3ZIAAAAAXMAAAAgAetugAQFr').then((response) => response.text()),
  fetch('https://jsdelivr.topthink.com/npm/@lzxue/l7-tianditu-data@0.2.0/provinces.json').then((response) => response.json()),
]);
const radians = Math.PI / 180;
const bend = Math.tan(0.314);
const hubs = new globalThis.Map();
const features = csv.trim().split(/\r?\n/).slice(1).map((row) => {
  const [from, to, value, type, ...endpoints] = row.split(',');
  const [lng1, lat1, lng2, lat2] = endpoints.map(Number);
  const weight = Number(value);
  for (const [name, coordinates] of [[from, [lng1, lat1]], [to, [lng2, lat2]]]) {
    const hub = hubs.get(name) ?? { name, coordinates, weight: 0 };
    hub.weight += weight;
    hubs.set(name, hub);
  }
  const y1 = Math.asinh(Math.tan(lat1 * radians)) / radians;
  const y2 = Math.asinh(Math.tan(lat2 * radians)) / radians;
  const dx = lng2 - lng1;
  const dy = y2 - y1;
  const length = Math.hypot(dx, dy);
  const segments = Math.min(30, Math.max(4, Math.ceil(length)));

  // Sample the L7 2.x quadratic arc in Web Mercator, using fewer segments on short routes.
  const coordinates = Array.from({ length: segments + 1 }, (_, index) => {
    const t = index / segments;
    const offset = t * (1 - t) * bend;
    const x = lng1 + dx * t - dy * offset;
    const y = y1 + dy * t + dx * offset;
    return [x, Math.atan(Math.sinh(y * radians)) / radians];
  });
  return { type: 'Feature', properties: { weight, type, length }, geometry: { type: 'LineString', coordinates } };
});
const routes = tableFromGeoJSON({ type: 'FeatureCollection', features });
const keyCities = {
  type: 'FeatureCollection',
  features: [...hubs.values()].sort((a, b) => b.weight - a.weight).slice(0, 20).map(({ name, coordinates, weight }) => ({
    type: 'Feature', properties: { name, weight }, geometry: { type: 'Point', coordinates },
  })),
};

const map = new Map({
  container: 'map',
  map: { type: 'none', wrapLongitude: false, backgroundColor: '#030d20' },
});
await map.ready;
map.fitBounds([[73, 3], [135, 54]], { padding: 30 });

await map.addLayer({
  id: 'migration-basemap', type: 'polygon',
  data: { ...provinces, features: provinces.features.filter(({ geometry }) => geometry.type === 'MultiPolygon') },
  fill: '#0a2042', stroke: '#1a4780', strokeWidth: 0.8,
});

await map.addLayer({
  id: 'migration-boundaries', type: 'line',
  data: { ...provinces, features: provinces.features.filter(({ geometry }) => geometry.type === 'MultiLineString') },
  stroke: '#639cda', strokeWidth: 1.25,
});

// Translucent routes brighten with each overlapping stroke.
await map.addLayer({
  id: 'migration-arcs', type: 'line', data: routes,
  strokeWidth: 0.85, stroke: '#329bff', opacity: 0.14,
  glow: { radius: 1.3, color: '#1c61f5', opacity: 0.35 },
});

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const cycle = 6;
  const outbound = features.filter(({ properties }) => properties.type === 'move_out' && properties.length >= 4)
    .sort((a, b) => b.properties.weight - a.properties.weight).slice(0, 120);
  const movingRoutes = outbound.flatMap(({ geometry }, index) => {
    const start = index / outbound.length * cycle;
    const duration = 1.8 + (index % 5) * 0.27;
    // Include the previous cycle so an in-flight trail can cross the playback boundary.
    return [start - cycle, start].map((phase) => ({
      type: 'Feature', geometry,
      properties: { timestamps: geometry.coordinates.map((_, vertex) => phase + duration * vertex / (geometry.coordinates.length - 1)) },
    }));
  });
  const data = tableFromGeoJSON({ type: 'FeatureCollection', features: movingRoutes });
  const trails = await map.addLayer({
    id: 'migration-trails', type: 'trips', data, currentTime: 0,
    stroke: '#34d6ff', strokeWidth: 3.2, opacity: 0.9, trailDuration: 0.68,
  });
  const heads = await map.addLayer({
    id: 'migration-heads', type: 'trips', data, currentTime: 0,
    stroke: '#eafcff', strokeWidth: 2.8, trailDuration: 0.12,
  });
  const startedAt = performance.now();
  let previousFrame = -1;
  function animate(now) {
    const frame = Math.floor((now - startedAt) * 0.03);
    if (frame !== previousFrame) {
      const time = ((now - startedAt) / 1000) % cycle;
      trails.setTime(time);
      heads.setTime(time);
      previousFrame = frame;
    }
    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
}

await map.addLayer({
  id: 'migration-hubs', type: 'point', data: keyCities,
  radius: 3, fill: '#d7faff', stroke: '#4acbff', strokeWidth: 1,
  glow: { radius: 5, color: '#159dff', opacity: 0.65 },
});

await map.addLayer({
  id: 'migration-city-labels', type: 'text', data: keyCities,
  text: { field: 'name' },
  fill: '#e5f8ff', haloColor: '#041027', fontSize: 12, fontWeight: '600',
  anchor: [0.5, 1], offset: [0, -6],
  collision: true, collisionPriority: { field: 'weight' },
});
```
