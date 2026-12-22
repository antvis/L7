# 震级加权的密度

加权计算地震热力图，突出强震集中区。

分类: 图层
在线运行: https://l7.antv.vision/zh/examples/heatmap-quake-weight/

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
  id: 'heatmap',
  type: 'heatmap',
  // USGS snapshot of M2.5+ earthquakes with location, depth, and magnitude.
  data: 'https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr',
  weight: ({ properties }) => Math.max(0, properties.magnitude),
  radius: 28,
  intensity: 0.042,
  colorRamp: ['#28163800', '#704083', '#d3678e', '#ffb57d', '#fff0ab'],
});
```
