# State boundaries in the contiguous US

Explore the 48 contiguous states and Washington, DC, colored by US Census region. Hover for details, click to highlight, and click empty space to clear the selection.

Category: Map scenes
Run online: https://l7.antv.vision/examples/scene-us-states/

```js
import { Map } from '@antv/l7';

// Census regions by state FIPS code. This view covers the contiguous US and DC.
// https://www2.census.gov/geo/pdfs/maps-data/maps/reference/us_regdiv.pdf
const regions = [
  { name: 'West', color: '#5dc3af', ids: '04 06 08 16 30 32 35 41 49 53 56' },
  { name: 'Midwest', color: '#eac584', ids: '17 18 19 20 26 27 29 31 38 39 46 55' },
  { name: 'South', color: '#de8e78', ids: '01 05 10 11 12 13 21 22 24 28 37 40 45 47 48 51 54' },
  { name: 'Northeast', color: '#89a8dd', ids: '09 23 25 33 34 36 42 44 50' },
];
const byFips = Object.fromEntries(regions.flatMap((region) =>
  region.ids.split(' ').map((id) => [id, region]),
));
// U.S. state boundaries and population density from the Leaflet choropleth sample.
const states = await fetch('https://mdn.alipayobjects.com/afts/file/8R98T7u2TpoAAAAARXAAAAgAetugAQFr').then((response) => response.json());
const features = states.features.filter(({ id }) => byFips[id]).map((state) => ({
  ...state,
  properties: { ...state.properties, region: byFips[state.id].name, color: byFips[state.id].color },
}));

const container = document.getElementById('map');
const map = new Map({
  container,
  tooltip: ({ layer, properties }) => layer.id === 'states' && properties ? `${properties.name} · ${properties.region}` : null,
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-95.5, 37],
      viewMode: '2D',
      zooms: [2.8, 20],
      showOversea: true,
      mapStyle: 'amap://styles/whitesmoke',
    }),
});
await map.ready;
map.fitBounds([[-125, 24], [-66, 50]], { padding: 38 });

await map.addLayer({
  id: 'states',
  type: 'polygon',
  data: { type: 'FeatureCollection', features },
  fill: { field: 'color' },
  opacity: 0.64,
  pickable: true,
  stroke: '#567482',
  strokeWidth: 0.9,
  hover: { fill: '#f6d5a5', stroke: '#ad6d35' },
  selection: { fill: '#ffb347', stroke: '#994a12' },
});

const legend = document.createElement('div');
legend.style.cssText = 'position:absolute;z-index:3;left:12px;bottom:36px;display:flex;flex-wrap:wrap;gap:6px 14px;padding:8px 10px;border-radius:6px;background:#102234;color:#fff;font:12px system-ui;pointer-events:none';
legend.innerHTML = regions.map(({ name, color }) =>
  `<span><span style="color:${color}" aria-hidden="true">■</span> ${name}</span>`,
).join('');
container.append(legend);
```
