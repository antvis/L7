# Earthquake magnitude

Scale circle area by earthquake magnitude along the US West Coast.

Category: Layers
Run online: https://l7.antv.vision/examples/point-quake-magnitude/

```js
import { Map } from '@antv/l7';

// Adapted from MapLibre GL JS Data-driven circles: https://maplibre.org/maplibre-gl-js/docs/examples/data-driven-circle-colors/

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-122, 39],
      zoom: 5.1,
      viewMode: '2D',
      zooms: [4, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  stroke: '#251b2b',
  strokeWidth: 0.8,
  // USGS snapshot of M2.5+ earthquakes with location, depth, and magnitude.
  data: 'https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr',
  radius: {
    field: 'magnitude',
    scale: { type: 'sqrt', domain: [0, 7], range: [1.8, 14], clamp: true },
  },
  fill: '#f7aa70',
  opacity: 0.72,
});
```
