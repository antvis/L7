# Fit selected data

Compute bounds from North Sea ports and use fitBounds to frame them.

Category: Data
Run online: https://l7.antv.vision/examples/geojson-bounds/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [14, 48],
      zoom: 4.05,
      viewMode: '2D',
      zooms: [3, 20],
      showOversea: true,
      mapStyle: 'amap://styles/whitesmoke',
    }),
});

// NGA World Port Index points with port names, ranks, and types.
const data = await fetch('https://mdn.alipayobjects.com/afts/file/5HHhSb9glyoAAAAAZ0AAAAgAetugAQFr').then((response) => response.json());

const features = data.features.filter(
  ({
    geometry: {
      coordinates: [x, y],
    },
  }) => x >= -2 && x <= 10 && y >= 51 && y <= 59,
);
const xs = features.map(({ geometry }) => geometry.coordinates[0]);
const ys = features.map(({ geometry }) => geometry.coordinates[1]);

map.fitBounds(
  [
    [Math.min(...xs), Math.min(...ys)],
    [Math.max(...xs), Math.max(...ys)],
  ],
  { padding: 48 },
);

await map.addLayer({
  id: 'point',
  type: 'point',
  stroke: '#f2f8f7',
  strokeWidth: 1,
  data: { ...data, features },
  radius: 4,
  fill: '#087882',
});
```
