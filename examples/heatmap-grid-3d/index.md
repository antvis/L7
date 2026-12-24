# NYC taxi trip-count columns

Bin NYC taxi tracks into square cells where color and column height both follow the count. Click a column to see its trip count.

Category: Layers
Run online: https://l7.antv.vision/examples/heatmap-grid-3d/

```js
import { Map } from '@antv/l7';

// Grid-aggregated 3D heatmap: NYC taxi trip tracks binned into square cells,
// with both color and column height driven by the per-cell trip count.

// Sampled NYC taxi routes from deck.gl with rebased timestamps.
const trips = await fetch('https://mdn.alipayobjects.com/afts/file/3Q6PQoaMyZcAAAAAXmAAAAgAetugAQFr').then((response) => response.json());
// Near New York these steps make cells approximately 240 meters wide.
const longitudeStep = 0.00285;
const latitudeStep = 0.00216;
const counts = new globalThis.Map();
for (const { geometry: { coordinates } } of trips.features) {
  const visited = new Set();
  for (const [longitude, latitude] of coordinates) {
    const column = Math.floor(longitude / longitudeStep);
    const row = Math.floor(latitude / latitudeStep);
    const key = `${column}:${row}`;
    if (visited.has(key)) continue;
    visited.add(key);
    const cell = counts.get(key);
    if (cell) {
      cell.properties.count++;
    } else {
      counts.set(key, {
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: [(column + 0.5) * longitudeStep, (row + 0.5) * latitudeStep],
        },
        properties: { count: 1 },
      });
    }
  }
}
const data = { type: 'FeatureCollection', features: [...counts.values()] };

const format = new Intl.NumberFormat('en');
let popup;
const map = new Map({
  container: 'map',
  onClick: ({ coordinate, pickInfo }) => {
    if (!popup) return;
    if (!coordinate || !pickInfo) {
      popup.update({ visible: false });
      return;
    }
    const count = pickInfo.properties.count;
    const value = format.format(count);
    const content = `${value} trip${count === 1 ? '' : 's'}`;
    popup.update({ coordinates: coordinate, content, visible: true });
  },
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-73.985, 40.735],
      zoom: 13.4,
      viewMode: '3D',
      pitch: 54,
      rotation: -22,
      maxPitch: 54,
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

popup = await map.addComponent({
  id: 'cell-details',
  type: 'popup',
  coordinates: [0, 0],
  content: '',
  visible: false,
  offsetY: -10,
});

await map.addLayer({
  id: 'heatmap-grid-3d',
  type: 'column',
  data,
  elevation: { field: 'count', scale: { type: 'sqrt', range: [200, 2600] } },
  radius: 95,
  fill: {
    field: 'count',
    scale: { type: 'linear', range: ['#2b5f8e', '#3fae9c', '#e9d06a', '#f2836b'] },
  },
  opacity: 0.92,
  stroke: '#c5ded396',
  strokeWidth: 0.9,
  pickable: true,
});
```
