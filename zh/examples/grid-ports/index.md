# 沿海港口方格

在等大小网格内用色阶展示港口计数。

分类: 图层
在线运行: https://l7.antv.vision/zh/examples/grid-ports/

```js
import { Map } from '@antv/l7';

// Adapted from deck.gl GridLayer: https://deck.gl/docs/api-reference/aggregation-layers/grid-layer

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
  id: 'grid',
  type: 'grid',
  // NGA World Port Index points with port names, ranks, and types.
  data: 'https://mdn.alipayobjects.com/afts/file/5HHhSb9glyoAAAAAZ0AAAAgAetugAQFr',
  cellSizeMeters: 125_000,
  fill: {
    field: 'count',
    scale: {
      type: 'threshold',
      domain: [2, 4, 7],
      range: ['#31777e', '#51a69c', '#95d39a', '#ffdc93'],
    },
  },
  opacity: 0.85,
});
```
