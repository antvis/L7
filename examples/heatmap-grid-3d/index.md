# Grid 3D heatmap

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

const map = new Map({
  container: 'map',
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

const locale = document.documentElement.lang || 'en';
const formatCount = (count) => locale.startsWith('zh')
  ? `${count} 条轨迹`
  : `${count} trip${count === 1 ? '' : 's'}`;

await map.addComponent({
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
  onClick: ({ coordinate, properties }) => {
    if (!coordinate) return;
    void map.updateComponent('cell-details', {
      coordinates: coordinate,
      content: formatCount(properties.count),
      visible: true,
    });
  },
});
```
