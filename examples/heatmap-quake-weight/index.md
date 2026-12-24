# Compare Alaska earthquake heatmaps

Compare event counts and magnitude weighting with the same color ramp. Counting gives each event a weight of 1. Magnitude weighting divides magnitude by 3.

Category: Layers
Run online: https://l7.antv.vision/examples/heatmap-quake-frequency/

```js
import { Map } from '@antv/l7';

const container = document.getElementById('map');
const map = new Map({
  container,
  map: { type: 'none', wrapLongitude: false, backgroundColor: '#0c1e32' },
});
await map.ready;
map.fitBounds([[-169, 51], [-132, 67]], { padding: 18 });

await map.addLayer({
  id: 'land', type: 'polygon', data: '/world-land.geojson',
  fill: '#233b50', stroke: '#436073', strokeWidth: 0.8,
});

// USGS snapshot of M2.5+ earthquakes with location, depth and magnitude.
const heatmap = {
  id: 'earthquakes', type: 'heatmap',
  data: 'https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr',
  weight: 1,
  radius: 24,
  intensity: 0.1,
  colorRamp: ['#15365200', '#408aca', '#66dfd0', '#fff49b', '#f68464'],
};
await map.addLayer(heatmap);

const toolbar = document.createElement('div');
toolbar.setAttribute('role', 'group');
toolbar.setAttribute('aria-label', 'Earthquake weighting');
toolbar.style.cssText = 'position:absolute;z-index:3;top:12px;left:12px;display:flex;gap:4px;padding:4px;border-radius:7px;background:#0c1e32ef;font:13px system-ui';
const modes = [
  { label: 'Event count', weight: 1 },
  { label: 'Magnitude weighted', weight: ({ properties }) => Math.max(0, properties.magnitude) / 3 },
];
const buttons = modes.map(({ label, weight }, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.style.cssText = 'padding:6px 9px;border:0;border-radius:4px;font:inherit;cursor:pointer';
  const activate = (active) => {
    button.setAttribute('aria-pressed', String(active));
    button.style.background = active ? '#89e4dd' : 'transparent';
    button.style.color = active ? '#0c2530' : '#d9e9f3';
  };
  activate(index === 0);
  button.addEventListener('click', async () => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    for (const item of buttons) item.button.disabled = true;
    try {
      await map.updateLayer('earthquakes', { weight });
      for (const item of buttons) item.activate(item.button === button);
    } finally {
      for (const item of buttons) item.button.disabled = false;
    }
  });
  toolbar.append(button);
  return { button, activate };
});
container.append(toolbar);

const legend = document.createElement('div');
legend.style.cssText = 'position:absolute;z-index:3;right:12px;bottom:24px;width:146px;padding:7px 9px;border-radius:5px;background:#0c1e32ef;color:#d9e9f3;font:12px system-ui;pointer-events:none';
const ramp = document.createElement('div');
ramp.style.cssText = `height:5px;border-radius:3px;background:linear-gradient(90deg,${heatmap.colorRamp.join(',')})`;
const labels = document.createElement('div');
labels.style.cssText = 'display:flex;justify-content:space-between;margin-top:4px';
labels.innerHTML = '<span>Lower intensity</span><span>Higher</span>';
legend.append(ramp, labels);
container.append(legend);
```
