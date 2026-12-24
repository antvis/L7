# Linear focal-depth colors

Interpolate colors continuously between shallow and deep earthquakes.

Category: Layers
Run online: https://l7.antv.vision/examples/style-linear-depth/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-151, 62],
      zoom: 4.75,
      viewMode: '2D',
      zooms: [4, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  stroke: '#192735',
  strokeWidth: 1,
  // USGS snapshot of M2.5+ earthquakes with location, depth, and magnitude.
  data: 'https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr',
  radius: 5,
  fill: {
    field: 'depth',
    scale: { type: 'linear', domain: [0, 180], range: ['#81dece', '#ff9575'], clamp: true },
  },
  opacity: 0.76,
});
```
