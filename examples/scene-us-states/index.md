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

// Label positions within the contiguous states and DC, keyed by postal abbreviation.
const labels = {
  AL: [-86.8, 32.8], AZ: [-111.8, 34.4], AR: [-92.4, 34.8], CA: [-119.5, 36.9],
  CO: [-105.5, 39], CT: [-72.7, 41.6], DE: [-75.5, 39], DC: [-77.02, 38.91],
  FL: [-81.7, 27.8], GA: [-83.5, 32.6], ID: [-114.8, 44.2], IL: [-89.2, 40.1],
  IN: [-86.1, 40], IA: [-93.5, 42.1], KS: [-98.4, 38.5], KY: [-85.3, 37.4],
  LA: [-92.2, 31.1], ME: [-69.2, 45.3], MD: [-76.8, 39.2], MA: [-72.1, 42.3],
  MI: [-84.6, 44], MN: [-94.3, 46], MS: [-89.7, 32.7], MO: [-92.5, 38.5],
  MT: [-110.8, 47], NE: [-99.8, 41.5], NV: [-116.9, 39.3], NH: [-71.6, 43.8],
  NJ: [-74.6, 40.1], NM: [-106, 34.5], NY: [-75.2, 43.1], NC: [-79.5, 35.5],
  ND: [-100.3, 47.5], OH: [-82.8, 40.4], OK: [-97.4, 35.6], OR: [-120.4, 44],
  PA: [-77.8, 41], RI: [-71.5, 41.7], SC: [-80.9, 33.9], SD: [-100.2, 44.5],
  TN: [-86.2, 35.9], TX: [-99.3, 31.5], UT: [-111.7, 39.3], VT: [-72.7, 44.1],
  VA: [-79.2, 37.4], WA: [-120.8, 47.4], WV: [-80.8, 38.6], WI: [-89.9, 44.6],
  WY: [-107.5, 43],
};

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
      showLabel: false,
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

await map.addLayer({
  id: 'state-labels',
  type: 'text',
  data: {
    type: 'FeatureCollection',
    features: Object.entries(labels).map(([name, coordinates]) => ({
      type: 'Feature', properties: { name }, geometry: { type: 'Point', coordinates },
    })),
  },
  text: { field: 'name' },
  fill: '#23364c',
  fontSize: 12,
  fontWeight: '600',
  haloColor: '#ffffff',
  collision: true,
  pickable: false,
});

const legend = document.createElement('div');
legend.style.cssText = 'position:absolute;z-index:3;left:12px;bottom:36px;display:flex;flex-wrap:wrap;gap:6px 14px;padding:8px 10px;border-radius:6px;background:#102234;color:#fff;font:12px system-ui;pointer-events:none';
legend.innerHTML = regions.map(({ name, color }) =>
  `<span><span style="color:${color}" aria-hidden="true">■</span> ${name}</span>`,
).join('');
container.append(legend);
```
