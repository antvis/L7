# Airport icons and codes

Place icons and airport codes together, giving major airports priority. Click an icon or label to see the airport name.

Category: Layers
Run online: https://l7.antv.vision/examples/icon-text-airports/

```js
import { Map } from '@antv/l7';

// OurAirports point data with airport names, codes, and categories.
const airports = await fetch('https://mdn.alipayobjects.com/afts/file/Bf0PTbEDb7EAAAAAgBAAAAgAetugAQFr').then((response) => response.json());
const data = {
  type: 'FeatureCollection',
  features: airports.features.filter(({ geometry: { coordinates: [longitude, latitude] }, properties }) =>
    properties.code && longitude > -15 && longitude < 30 && latitude > 36 && latitude < 61)
    .map((feature) => ({ ...feature, id: feature.properties.code })),
};

const container = document.querySelector('#map');
container.style.background = '#e8f0f5';
const map = new Map({
  container,
  map: { type: 'none', center: [8, 49], zoom: 4.5, wrapLongitude: false },
});
await map.addLayer({
  id: 'land',
  type: 'polygon',
  // Natural Earth country boundaries and selected attributes.
  data: 'https://mdn.alipayobjects.com/afts/file/y0GdSrsXC9sAAAAAUAAAAAgAetugAQFr',
  fill: '#f8f9f4',
  stroke: '#b8c9ce',
  strokeWidth: 1,
});

const selection = document.createElement('output');
selection.style.cssText = 'position:absolute;left:12px;bottom:12px;padding:7px 10px;background:white;color:#1a3d53;border-radius:4px;font:13px sans-serif;pointer-events:none';
selection.hidden = true;
container.append(selection);

const symbols = {
  data,
  collisionGroup: 'airports',
  collisionPriority: ({ properties }) => properties.kind === 'Major airport' ? 1 : 0,
  pickable: true,
  onClick: ({ properties }) => {
    selection.textContent = `${properties.code} · ${properties.name}`;
    selection.hidden = false;
  },
};
await map.addLayer({
  ...symbols,
  id: 'airport-icons',
  type: 'icon',
  // PNG icon used to mark airport locations.
  iconUrl: 'https://mdn.alipayobjects.com/afts/file/851KRKe-GSkAAAAAGWAAAAgAetugAQFr',
  height: ({ properties }) => properties.kind === 'Major airport' ? 16 : 10,
  tint: '#1d5d79',
});
await map.addLayer({
  ...symbols,
  id: 'airport-codes',
  type: 'text',
  text: { field: 'code' },
  fontSize: 12,
  fontWeight: 'bold',
  fill: '#1a3d53',
  haloColor: '#ffffff',
  anchor: [0, 0.5],
  offset: ({ properties }) => [properties.kind === 'Major airport' ? 11 : 7, 0],
  anchorCandidates: [[0, 1], [0, 0]],
});
```
