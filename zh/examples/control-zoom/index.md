# 缩放按钮

在港口地图上添加默认的放大、缩小按钮。

分类: 组件
在线运行: https://l7.antv.vision/zh/examples/control-zoom/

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
  // NGA World Port Index points with port names, ranks, and types.
  data: 'https://mdn.alipayobjects.com/afts/file/5HHhSb9glyoAAAAAZ0AAAAgAetugAQFr',
  radius: 3,
  fill: '#82e6d2',
});

await map.addComponent({
  id: 'control',
  type: 'control',
  offsetX: -14,
  offsetY: 14,
});
```
