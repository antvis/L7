# City population heatmap

Map Natural Earth cities with a population-weighted heatmap.

Category: Layers
Run online: https://l7.antv.vision/examples/density/

```js
import { Map, tdtStyle } from '@antv/l7';

// 生产环境请切换为自己的 Key。
const token = 'b72aa81ac2b3cae941d1eb213499e15e';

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
    [96, 19],
    [129, 44],
  ],
  { padding: 20 },
);

await map.addLayer({
  id: 'density',
  type: 'heatmap',
  // GeoNames city locations with names, population counts, and capital flags.
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  weight: {
    field: 'population',
    scale: { type: 'sqrt', domain: [0, 20_000_000], range: [1, 10], clamp: true },
  },
  radius: 32,
  intensity: 0.05,
  colorRamp: ['#34599500', '#3a7eae', '#57c79f', '#ffe285', '#f68358'],
});
```
