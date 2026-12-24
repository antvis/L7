# Manhattan footprints and extrusions

Switch between flat footprints and extruded buildings. Both views use the same color scale for recorded heights.

Category: Layers
Run online: https://l7.antv.vision/examples/polygon-extrusion-toggle/

```js
import { Map } from '@antv/l7';

const breaks = [40, 95, 170];
const colors = ['#3a7c99', '#63aab5', '#87d1c3', '#f0d59e'];

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [-74.005, 40.714], zoom: 14.0, pitch: 51, bearing: -22, backgroundColor: '#0c1e32' },
});

await map.addLayer({
  id: 'boroughs', type: 'polygon', data: '/example-data/nyc-borough-boundaries.geojson',
  fill: '#1c3246', stroke: '#456178', strokeWidth: 1,
});

await map.addLayer({
  id: 'polygon',
  type: 'polygon',
  // Overture Maps building footprints and heights for Manhattan.
  data: 'https://mdn.alipayobjects.com/afts/file/1cEsQbgo4WIAAAAAgDAAAAgAetugAQFr',
  elevation: { field: 'height' },
  fill: { field: 'height', scale: { type: 'threshold', domain: breaks, range: colors } },
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'flat',
      label: 'Flat footprints',
      icon: '2D',
      onClick: ({ map }) => map.updateLayer('polygon', { extruded: false }),
    },
    {
      id: 'towers',
      label: 'Extrude footprints',
      icon: '3D',
      onClick: ({ map }) => map.updateLayer('polygon', { extruded: true }),
    },
  ],
});

const legend = document.createElement('div');
legend.style.cssText = 'position:absolute;z-index:3;left:12px;bottom:22px;padding:7px 9px;border-radius:5px;background:#111d2de8;color:#e3edf2;font:12px/1.6 system-ui;pointer-events:none';
const title = document.createElement('div');
title.textContent = 'Building height (m)';
const labels = document.createElement('div');
labels.style.cssText = 'display:flex;gap:9px';
const ranges = [`<${breaks[0]}`, `${breaks[0]}–<${breaks[1]}`, `${breaks[1]}–<${breaks[2]}`, `≥${breaks[2]}`];
for (const [index, range] of ranges.entries()) {
  const item = document.createElement('span');
  item.style.borderTop = `2px solid ${colors[index]}`;
  item.textContent = range;
  labels.append(item);
}
legend.append(title, labels);
map.getContainer().append(legend);
```
