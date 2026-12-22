# Airport hexagon density

Bin East Asian airports into hexagons and identify the densest areas.

Category: Layers
Run online: https://l7.antv.vision/examples/hexbin-airports/

```js
import { Map, tdtStyle } from '@antv/l7';

// 生产环境请切换为自己的 Key。
const token = 'b72aa81ac2b3cae941d1eb213499e15e';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [115, 30],
      zoom: 4.15,
      viewMode: '2D',
      showOversea: true,
      mapStyle: 'amap://styles/whitesmoke',
    }),
});

await map.addLayer({
  id: 'hexagon',
  type: 'hexagon',
  // OurAirports point data with airport names, codes, and categories.
  data: 'https://mdn.alipayobjects.com/afts/file/Bf0PTbEDb7EAAAAAgBAAAAgAetugAQFr',
  radius: 92_000,
  fill: {
    field: 'count',
    scale: {
      type: 'threshold',
      domain: [2, 3, 5],
      range: ['#395784', '#667ac0', '#b594e5', '#ffb2d4'],
    },
  },
});
```
