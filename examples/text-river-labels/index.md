# Label rivers along their paths

Place names along the Mississippi and its tributaries. Zoom to see labels on short segments or overlapping paths drop out.

Category: Layers
Run online: https://l7.antv.vision/examples/text-river-labels/

```js
import { Map } from '@antv/l7';

const container = document.getElementById('map');
const narrow = container.clientWidth < 480;
const map = new Map({
  container,
  map: { type: 'none', backgroundColor: '#122c3c' },
});
await map.ready;
map.fitBounds(narrow ? [[-99, 31], [-83, 44]] : [[-104, 29.4], [-80, 45]], { padding: 22 });

await map.addLayer({
  id: 'land', type: 'polygon', data: '/world-land.geojson',
  fill: '#183645', stroke: '#375566', strokeWidth: 0.8,
});

// Natural Earth centerlines for five rivers in the Mississippi basin.
const network = await fetch('/example-data/mississippi-river-network.geojson').then((response) => response.json());
const rivers = { ...network, features: network.features.filter(({ properties }) => properties.kind === 'river') };
const labels = { ...network, features: network.features.filter(({ properties }) => properties.kind === 'label') };
await map.addLayer({
  id: 'rivers', type: 'line', data: rivers,
  stroke: ({ properties }) => properties.name === 'Mississippi' ? '#94eee4' : '#61b8cc',
  strokeWidth: ({ properties }) => properties.name === 'Mississippi' ? 3 : 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
});
await map.addLayer({
  id: 'river-labels',
  type: 'text',
  data: labels,
  placement: 'line',
  text: { field: 'name' },
  fill: '#d4f8ee',
  haloColor: '#183645',
  fontSize: narrow ? 11 : 13,
  fontWeight: '600',
  anchor: [0.5, 1],
  offset: [0, -5],
  collision: true,
  collisionPriority: ({ properties }) => properties.name === 'Mississippi' ? 2 : 1,
});
```
