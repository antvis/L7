# City migration arcs

Draw 6,780 records from the original L7 arc map as glowing purple curves that highlight busy connections between cities.

Category: Map scenes
Run online: https://l7.antv.vision/examples/scene-china-migration-glow/

```js
import { Map, tableFromGeoJSON } from '@antv/l7';

// L7 sample CSV of movement between Chinese cities.
const csv = await fetch('https://mdn.alipayobjects.com/afts/file/kZ6rRIMR3ZIAAAAAXMAAAAgAetugAQFr').then((response) => response.text());
const radians = Math.PI / 180;
const bend = Math.tan(0.314);
const segments = 30;
const features = csv.trim().split(/\r?\n/).slice(1).map((row) => {
  const [lng1, lat1, lng2, lat2] = row.split(',').slice(4).map(Number);
  const y1 = Math.asinh(Math.tan(lat1 * radians)) / radians;
  const y2 = Math.asinh(Math.tan(lat2 * radians)) / radians;
  const dx = lng2 - lng1;
  const dy = y2 - y1;

  // Sample the L7 2.x quadratic arc in Web Mercator. Reversing a route flips the bend.
  const coordinates = Array.from({ length: segments + 1 }, (_, index) => {
    const t = index / segments;
    const offset = t * (1 - t) * bend;
    const x = lng1 + dx * t - dy * offset;
    const y = y1 + dy * t + dx * offset;
    return [x, Math.atan(Math.sinh(y * radians)) / radians];
  });
  return { type: 'Feature', geometry: { type: 'LineString', coordinates } };
});
const routes = tableFromGeoJSON({ type: 'FeatureCollection', features });

// Load the AMap JS API with your own key and security configuration when running this example standalone.
const map = new Map({
  container: 'map',
  map: (container) => new window.AMap.Map(container, {
    center: [107.7779, 35.4433],
    zoom: 4,
    viewMode: '2D',
    mapStyle: 'amap://styles/dark',
  }),
});
await map.ready;
map.fitBounds([[77, 18], [132, 53]], { padding: 35 });

await map.addLayer({
  id: 'migration-halo',
  type: 'line',
  data: routes,
  strokeWidth: 3,
  stroke: '#792be4',
  opacity: 0.036,
});

await map.addLayer({
  id: 'migration-arcs',
  type: 'line',
  data: routes,
  strokeWidth: 0.8,
  stroke: '#d791ff',
  opacity: 0.18,
});
```
