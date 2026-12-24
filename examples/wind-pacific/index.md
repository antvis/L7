# Eastern Pacific wind speeds

Animate a wind snapshot over the eastern Pacific and vary particle color and width by wind speed at 10 m.

Category: Layers
Run online: https://l7.antv.vision/examples/wind-pacific/

```js
import { Map } from '@antv/l7';

// Adapted from Mapbox WebGL Wind: https://github.com/mapbox/webgl-wind
const container = document.getElementById('map');
const speedBreaks = [5, 10, 15];
const speedColors = ['#66bde8', '#69e2cd', '#ffd184', '#ff8a76'];

const map = new Map({
  container,
  map: { type: 'none', backgroundColor: '#0a1d30' },
});
await map.ready;
map.fitBounds([[-155, -38], [-78, 43]], { padding: 14 });

await map.addLayer({
  id: 'land', type: 'polygon', data: '/world-land.geojson',
  fill: '#213749', stroke: '#4b6a7e', strokeWidth: 0.8,
});
await map.addLayer({
  id: 'wind',
  type: 'wind',
  // Open-Meteo snapshot of 10 m winds on a 1° eastern Pacific grid.
  data: 'https://mdn.alipayobjects.com/afts/file/1g7TTJPf7ZcAAAAAgBAAAAgAetugAQFr',
  stroke: {
    field: 'speed',
    scale: { type: 'threshold', domain: speedBreaks, range: speedColors },
  },
  strokeWidth: { field: 'speed', scale: { type: 'linear', range: [0.8, 2.6] } },
  particleCount: 1400,
  trailLengthPixels: 18,
  speedFactor: 21_000,
});

const speedLabels = [
  `<${speedBreaks[0]}`,
  `${speedBreaks[0]}–<${speedBreaks[1]}`,
  `${speedBreaks[1]}–<${speedBreaks[2]}`,
  `≥${speedBreaks[2]}`,
];
const legend = document.createElement('div');
legend.style.cssText = 'position:absolute;z-index:3;left:12px;bottom:18px;padding:8px 10px;border-radius:6px;background:#0a1d30f2;color:#e5f0f3;font:12px/1.5 system-ui;pointer-events:none';
const label = document.createElement('div');
label.textContent = 'Wind speed at 10 m (m/s)';
legend.append(label);
const bins = document.createElement('div');
bins.style.cssText = 'display:flex;gap:9px';
for (const [index, binLabel] of speedLabels.entries()) {
  const bin = document.createElement('span');
  bin.style.borderTop = `2px solid ${speedColors[index]}`;
  bin.textContent = binLabel;
  bins.append(bin);
}
legend.append(bins);
container.append(legend);
```
