# Atlantic wind

Advect particles over the Atlantic basin with real-time wind components.

Category: Layers
Run online: https://l7.antv.vision/examples/wind-atlantic/

```js
import { Map } from '@antv/l7';

// Adapted from Mapbox WebGL Wind: https://github.com/mapbox/webgl-wind

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-60, 8],
      zoom: 2.5,
      viewMode: '2D',
      zooms: [2.2, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'wind',
  type: 'wind',
  // Open-Meteo snapshot of 10 m winds on a 1° Atlantic grid.
  data: 'https://mdn.alipayobjects.com/afts/file/_7S-RqkwjkQAAAAAgBAAAAgAetugAQFr',
  stroke: '#82dded',
  particleCount: 1600,
  trailLengthPixels: 16,
  speedFactor: 20_000,
});
```
