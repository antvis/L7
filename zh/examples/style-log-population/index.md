# 城市人口对数比例尺

压缩人口跨度，让小城市与超大城市同时可读。

分类: 图层
在线运行: https://l7.antv.vision/zh/examples/style-log-population/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [22, 17],
      zoom: 3,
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
    scale: { type: 'log', domain: [100_000, 30_000_000], range: [2, 14], clamp: true },
    fallback: 2,
  },
  fill: '#f6a9a3',
  opacity: 0.8,
});
```
