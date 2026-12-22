# 蜂窝 3D 热力图

全球地震按六边形聚合，颜色与高度同时表达各格的事件数量。

分类: 图层
在线运行: https://l7.antv.vision/zh/examples/heatmap-hexagon/

```js
import { Map } from '@antv/l7';

// Hexagon-aggregated heatmap: global earthquakes binned into hexagonal cells,
// with color and height driven by the per-cell event count.

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [140, -8],
      zoom: 2.35,
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'heatmap-hexagon',
  type: 'hexagon',
  // USGS snapshot of M2.5+ earthquakes with location, depth, and magnitude.
  data: 'https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr',
  radius: 320_000,
  fill: {
    field: 'count',
    scale: {
      type: 'threshold',
      domain: [10, 40, 120],
      range: ['#22577a', '#38a3a5', '#f6c174', '#ef6351'],
    },
  },
  opacity: 0.9,
});
```
