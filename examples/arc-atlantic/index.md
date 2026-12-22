# North Atlantic airport links

See great circles from London Heathrow in a Mercator view.

Category: Layers
Run online: https://l7.antv.vision/examples/arc-atlantic/

```js
import { Map } from '@antv/l7';

// Adapted from deck.gl ArcLayer: https://deck.gl/docs/api-reference/layers/arc-layer

// Airport coordinates are real. The links illustrate connections, independent of flight schedules.
const origin = [-0.46, 51.47];
const destinations = [
  [[-73.78, 40.64], '#ffb981'],
  [[-79.63, 43.68], '#ffa5ab'],
  [[-71.01, 42.36], '#d4b0ea'],
  [[-3.57, 40.47], '#66ead2'],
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
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-41, 48],
      zoom: 2.5,
      viewMode: '2D',
      zooms: [2.4, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'arc',
  type: 'arc',
  data,
  stroke: { field: 'color' },
  strokeWidth: 2.5,
});
```
