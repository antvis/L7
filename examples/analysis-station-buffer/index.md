# Station buffers

Use buffer to draw a 500 m straight-line radius around each station. Change the radius to compare overlaps or hover over a station for its name.

Category: Data
Run online: https://l7.antv.vision/examples/analysis-station-buffer/

```js
import { Map } from '@antv/l7';
import { buffer } from '@antv/l7/analysis';

const stations = await fetch('/example-data/nyc-station-complexes.geojson').then((r) => r.json());
// A straight-line radius in meters, independent of the map zoom.
const zones = async (distance) => (await buffer({ source: { data: stations }, distance })).data;

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [-73.981, 40.719], zoom: 12, backgroundColor: '#0b1c30' },
  tooltip: ({ properties }) => properties.name,
});
await map.addLayer({
  id: 'land', type: 'polygon', data: '/example-data/nyc-borough-boundaries.geojson',
  fill: '#213f54', stroke: '#527388', strokeWidth: 1,
});
await map.addLayer({
  id: 'buffers', type: 'polygon', data: await zones(500),
  fill: '#28dfbc', opacity: 0.38, stroke: '#70f5de', strokeWidth: 1,
});
await map.addLayer({
  id: 'stations', type: 'point', data: stations, pickable: true,
  radius: 3, fill: '#ffda75', stroke: '#132e40', strokeWidth: 1, hover: { fill: '#ffffff' },
});
await map.addComponent({ id: 'scale', type: 'scale', position: 'bottom-left', offsetX: 16, offsetY: -16 });

const radius = document.createElement('select');
radius.setAttribute('aria-label', 'Buffer radius');
radius.style.cssText = 'position:absolute;top:14px;left:14px;z-index:3;padding:6px;border-radius:6px';
for (const m of [250, 500, 750]) radius.add(new Option(`${m} m`, String(m), false, m === 500));
radius.onchange = async () => map.updateLayer('buffers', { data: await zones(Number(radius.value)) });
map.getContainer().append(radius);
```
