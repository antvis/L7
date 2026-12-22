# Pacific great circles

Connect Haneda to Pacific Rim airports along great circles.

Category: Layers
Run online: https://l7.antv.vision/examples/arc-pacific/

```js
import { Map } from '@antv/l7';

// Adapted from deck.gl ArcLayer: https://deck.gl/docs/api-reference/layers/arc-layer

// Airport coordinates are real. The links illustrate connections, independent of flight schedules.
const origin = [139.78, 35.55];
const destinations = [
  [[-122.38, 37.62], '#64e5d8'],
  [[-157.92, 21.32], '#ebbd78'],
  [[-123.18, 49.19], '#c0abff'],
  [[151.18, -33.94], '#f6929a'],
];
const data = {
  type: 'FeatureCollection',
  features: destinations.map(([coordinates, color]) => ({
    type: 'Feature',
    geometry: { type: 'LineString', coordinates: [origin, coordinates] },
    properties: { color },
  })),
};

const map = new Map({
  container: 'map',
  map: { type: 'globe', center: [169, 24], zoom: -0.03 },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  // Natural Earth generalized land polygons for the global basemap.
  data: '/world-land.geojson',
  fill: '#386a73',
});

await map.addLayer({
  id: 'arc',
  type: 'arc',
  data,
  stroke: { field: 'color' },
  strokeWidth: 2.7,
});
```
