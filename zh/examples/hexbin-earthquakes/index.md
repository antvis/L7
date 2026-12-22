# 地震六边形聚合

以六边形网格统计阿拉斯加地震的数量。

分类: 图层
在线运行: https://l7.antv.vision/zh/examples/hexbin-earthquakes/

```js
import { Map } from '@antv/l7';

// Adapted from deck.gl HexagonLayer: https://deck.gl/docs/api-reference/aggregation-layers/hexagon-layer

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
  id: 'hexagon',
  type: 'hexagon',
  // USGS snapshot of M2.5+ earthquakes with location, depth, and magnitude.
  data: 'https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr',
  radius: 63_000,
  fill: {
    field: 'count',
    scale: {
      type: 'threshold',
      domain: [5, 20, 60],
      range: ['#406d89', '#5daeb1', '#f6c174', '#ff795b'],
    },
  },
  opacity: 0.88,
});
```
