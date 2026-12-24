# City populations with GeoArrow

Plot capitals and cities of at least one million around Europe from a GeoArrow table. Size the circles by population and hover for city details.

Category: Layers
Run online: https://l7.antv.vision/examples/layer-class-point/

```js
import { Map, tableFromGeoJSON } from '@antv/l7';

const container = document.getElementById('map');
const bounds = [[-12, 36], [32, 61]];
const [[west, south], [east, north]] = bounds;

// GeoNames locations, city populations and capital flags.
const cities = await fetch('https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr')
  .then((response) => response.json());
const features = cities.features.filter(({ geometry, properties }) => {
  const [lng, lat] = geometry.coordinates;
  return lng >= west && lng <= east && lat >= south && lat <= north
    && (properties.capital || properties.population >= 1_000_000);
});
const table = tableFromGeoJSON({ type: 'FeatureCollection', features });
const labeledCities = new Set(['London', 'Paris', 'Madrid', 'Berlin', 'Rome', 'Warsaw', 'Athens', 'Istanbul']);
const capitalColor = '#ffc878';
const cityColor = '#59d3ce';
const population = new Intl.NumberFormat('en');
const map = new Map({
  container,
  map: { type: 'none', backgroundColor: '#0c2334' },
  tooltip: ({ properties }) => `${properties.name} · ${population.format(properties.population)}`,
});
await map.ready;
map.fitBounds(bounds, { padding: 28 });

await map.addLayer({
  id: 'land', type: 'polygon', data: '/world-land.geojson',
  fill: '#1d3948', stroke: '#416272', strokeWidth: 0.75,
});
await map.addLayer({
  id: 'cities',
  type: 'point',
  data: table,
  radius: ({ properties }) => Math.max(3.2, 2.9 * Math.sqrt(properties.population / 1_000_000)),
  fill: ({ properties }) => properties.capital ? capitalColor : cityColor,
  stroke: '#0c2334',
  strokeWidth: 1,
  opacity: 0.9,
  pickable: true,
  hover: { stroke: '#fff4df' },
});

await map.addLayer({
  id: 'city-labels',
  type: 'text',
  data: table,
  text: ({ properties }) => labeledCities.has(properties.name) ? properties.name : '',
  fontSize: 12,
  fill: '#e5f0f3',
  haloColor: '#0c2334',
  anchor: [0.5, 1],
  offset: [0, -14],
  collision: true,
});

const legend = document.createElement('div');
legend.style.cssText = 'position:absolute;z-index:3;left:12px;bottom:18px;padding:8px 10px;border-radius:6px;background:#0c2334f2;color:#e5f0f3;font:12px/1.5 system-ui;pointer-events:none';
legend.innerHTML = `<div>Larger circles indicate more people</div>
  <span style="color:${capitalColor}" aria-hidden="true">●</span> Capital
  <span style="margin-left:8px;color:${cityColor}" aria-hidden="true">●</span> Other cities with 1M+`;
container.append(legend);
```
