# 北美河流等级

用河流等级驱动线宽，区分干流和支流。

分类: 图层
在线运行: https://l7.antv.vision/zh/examples/line-river-rank/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-98, 39],
      zoom: 3.85,
      viewMode: '2D',
      zooms: [2.8, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'line',
  type: 'line',
  // Natural Earth river and lake centerlines with names and scale ranks.
  data: 'https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@v5.1.2/geojson/ne_10m_rivers_lake_centerlines.geojson',
  strokeWidth: { field: 'scalerank', scale: { type: 'threshold', domain: [3, 6], range: [4, 2, 0.9] } },
  stroke: '#79d4ff',
  opacity: 0.86,
});
```
