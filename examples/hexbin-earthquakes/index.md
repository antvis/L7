# Earthquakes by hexagon

Switch between Alaska and the western Pacific to compare two grid sizes. Both views use the same color scale for earthquake counts.

Category: Layers
Run online: https://l7.antv.vision/examples/hexbin-earthquakes/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', wrapLongitude: false, backgroundColor: '#0c1e32' },
});
await map.ready;

const regions = [
  { id: 'alaska', name: 'Alaska', bounds: [[-169, 51], [-132, 67]], radius: 63_000 },
  { id: 'pacific', name: 'Western Pacific', bounds: [[105, -45], [176, 46]], radius: 320_000 },
];
const first = regions[0];
map.fitBounds(first.bounds, { padding: 18 });
const breaks = [5, 20, 60];
const colors = ['#4b7996', '#66c3bc', '#f6c174', '#ff795b'];

await map.addLayer({
  id: 'land', type: 'polygon', data: '/world-land.geojson',
  fill: '#233b50', stroke: '#436073', strokeWidth: 0.8,
});
await map.addLayer({
  id: 'earthquakes',
  type: 'hexagon',
  // USGS snapshot of earthquakes with magnitude 2.5 and above.
  data: 'https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr',
  radius: first.radius,
  fill: { field: 'count', scale: { type: 'threshold', domain: breaks, range: colors } },
  stroke: '#0c1e32',
  strokeWidth: 1,
  opacity: 0.9,
});

await map.addComponent({
  id: 'region', type: 'control',
  position: 'top-left', offsetX: 12, offsetY: 12,
  buttons: regions.map(({ id, name, bounds, radius }) => ({
    id, label: name, icon: name,
    async onClick() {
      await map.updateLayer('earthquakes', { radius });
      map.fitBounds(bounds, { padding: 18 });
    },
  })),
});

const legend = document.createElement('div');
legend.style.cssText = 'position:absolute;z-index:3;left:12px;bottom:18px;padding:7px 9px;border-radius:5px;background:#0c1e32ef;color:#d9e9f3;font:12px/1.6 system-ui;pointer-events:none';
const title = document.createElement('div');
title.textContent = 'Earthquakes per cell';
const labels = document.createElement('div');
labels.style.cssText = 'display:flex;gap:9px';
const ranges = [`<${breaks[0]}`, `${breaks[0]}–${breaks[1]-1}`, `${breaks[1]}–${breaks[2]-1}`, `≥${breaks[2]}`];
for (const [index, range] of ranges.entries()) {
  const item = document.createElement('span');
  item.style.borderTop = `2px solid ${colors[index]}`;
  item.textContent = range;
  labels.append(item);
}
legend.append(title, labels);
map.getContainer().append(legend);
```
