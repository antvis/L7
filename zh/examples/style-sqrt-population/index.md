# 按人口比例绘制气泡

对人口取平方根映射半径，使气泡面积反映人口。

分类: 图层
在线运行: https://l7.antv.vision/zh/examples/style-sqrt-population/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [6, 24],
      zoom: 2,
      viewMode: '2D',
      zooms: [2.5, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  stroke: '#291e29',
  strokeWidth: 0.75,
  // GeoNames city locations with names, population counts, and capital flags.
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  radius: {
    field: 'population',
    scale: { type: 'sqrt', domain: [0, 30_000_000], range: [1.5, 23], clamp: true },
  },
  fill: '#ffc285',
  opacity: 0.76,
});
```
