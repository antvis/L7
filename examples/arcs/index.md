# Great-circle routes

Draw color-coded geodesic routes from Shanghai to cities around the world.

Category: Layers
Run online: https://l7.antv.vision/examples/arcs/

```js
import { Map } from '@antv/l7';

const origin = [121.47, 31.23];
const cities = [
  [[139.69, 35.69], '#1e5db3'],
  [[103.82, 1.35], '#047b69'],
  [[151.21, -33.87], '#b96b14'],
  [[55.27, 25.2], '#b54377'],
  [[-0.13, 51.51], '#5846a9'],
  [[28.05, -26.2], '#2b7d9f'],
  [[77.21, 28.61], '#b53c35'],
];

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [0, 0],
      zoom: 2,
      viewMode: '2D',
      showOversea: true,
      mapStyle: 'amap://styles/whitesmoke',
    }),
});
await map.ready;
map.fitBounds(
  [
    [-12, -42],
    [166, 72],
  ],
  { padding: 18 },
);

await map.addLayer({
  id: 'routes',
  type: 'arc',
  data: {
    type: 'FeatureCollection',
    features: cities.map(([coordinates, color]) => ({
      type: 'Feature',
      properties: { color },
      geometry: { type: 'LineString', coordinates: [origin, coordinates] },
    })),
  },
  stroke: { field: 'color' },
  strokeWidth: 2.5,
});

await map.addLayer({
  id: 'cities',
  type: 'point',
  data: {
    type: 'FeatureCollection',
    features: [origin, ...cities.map(([coordinates]) => coordinates)].map((coordinates) => ({
      type: 'Feature',
      geometry: { type: 'Point', coordinates },
    })),
  },
  fill: '#183c74',
  radius: 4,
});
```
