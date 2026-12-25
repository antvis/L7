# Stations by borough

Use summarizeWithin to count stations inside each New York City borough. Brighter areas have more stations. Hover for exact counts.

Category: Data
Run online: https://l7.antv.vision/examples/analysis-stations-within/

```js
import { Map } from '@antv/l7';
import { summarizeWithin } from '@antv/l7/analysis';

const stations = await fetch('/example-data/nyc-station-complexes.geojson').then((r) => r.json());
const { data } = await summarizeWithin({
  points: { data: stations },
  polygons: { data: '/example-data/nyc-borough-boundaries.geojson' },
  aggregates: [{ op: 'count', as: 'stations' }],
});

const map = new Map({
  container: 'map',
  map: { type: 'none', backgroundColor: '#101e32' },
  tooltip: ({ properties }) => `${properties.BoroName} · ${properties.stations} stations`,
});
await map.ready;
map.fitBounds([[-74.26, 40.49], [-73.70, 40.92]], { padding: 20 });

await map.addLayer({
  id: 'boroughs', type: 'polygon', data, pickable: true,
  fill: { field: 'stations', scale: { type: 'linear', range: ['#315990', '#64e9ae'] } },
  stroke: '#9be2dc', strokeWidth: 1, hover: { fill: '#f7c76a' },
});
await map.addLayer({
  id: 'stations', type: 'point', data: stations, radius: 1.8, fill: '#092239', pickable: false,
});

const counts = document.createElement('div');
counts.style.cssText = 'position:absolute;top:12px;left:12px;z-index:3;display:grid;grid-template-columns:auto auto;gap:5px 14px;padding:10px 12px;border-radius:6px;background:#1c3049ed;color:white;font:13px system-ui;pointer-events:none';
const totals = data.features.map(({ properties }) => properties);
for (const { BoroName, stations } of totals.sort((a, b) => b.stations - a.stations)) {
  const value = document.createElement('strong');
  value.style.cssText = 'color:#8af1cc;text-align:right';
  value.textContent = stations;
  counts.append(BoroName, value);
}
map.getContainer().append(counts);
```
