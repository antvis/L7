# 用函数突出首都

根据首都标记和人口字段，自定义颜色与大小。

分类: 图层
在线运行: https://l7.antv.vision/zh/examples/style-function-capitals/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [14, 48],
      zoom: 4.05,
      viewMode: '2D',
      zooms: [3, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  stroke: '#192735',
  strokeWidth: 1,
  // GeoNames city locations with names, population counts, and capital flags.
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  radius: ({ properties }) => (properties.capital ? 8 : 3.5),
  fill: ({ properties }) => (properties.capital ? '#ffd27e' : '#87aada'),
});
```
