# 公制与英制并排对照

同一地图放置两个比例尺，比较海湾的千米和英里尺度。

分类: 组件
在线运行: https://l7.antv.vision/zh/examples/scale-dual-units/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-123, 37.9],
      zoom: 7.9,
      viewMode: '2D',
      zooms: [6, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  // NGA World Port Index points with port names, ranks, and types.
  data: 'https://mdn.alipayobjects.com/afts/file/5HHhSb9glyoAAAAAZ0AAAAgAetugAQFr',
  radius: 5,
  fill: '#f1c480',
});

await map.addComponent({
  id: 'metric',
  type: 'scale',
  position: 'bottom-left',
  offsetX: 16,
  offsetY: -16,
  unit: 'metric',
});

await map.addComponent({
  id: 'imperial',
  type: 'scale',
  position: 'bottom-right',
  offsetX: -16,
  offsetY: -38,
  unit: 'imperial',
});
```
