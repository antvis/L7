# 按震级阈值设色

使用两个明确的震级分界应用三档颜色。

分类: 图层
在线运行: https://l7.antv.vision/zh/examples/style-threshold-magnitude/

```js
import { Map } from '@antv/l7';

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
  strokeWidth: 1,
  // USGS snapshot of M2.5+ earthquakes with location, depth, and magnitude.
  data: 'https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr',
  radius: 5,
  fill: {
    field: 'magnitude',
    scale: { type: 'threshold', domain: [2, 4], range: ['#7b93cc', '#ffd37c', '#ff887a'] },
  },
  opacity: 0.73,
});
```
