# 公制比例尺

拖动与缩放五大湖地图，比例尺自动切换米和千米。

分类: 组件
在线运行: https://l7.antv.vision/zh/examples/scale-metric/

```js
import { Map } from '@antv/l7';

// Adapted from OpenLayers Scale line: https://openlayers.org/en/latest/examples/scale-line.html

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-85, 45],
      zoom: 5.35,
      viewMode: '2D',
      zooms: [3.5, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'polygon',
  type: 'polygon',
  // HydroLAKES polygons for the 3,000 largest lakes, with area in km².
  data: 'https://mdn.alipayobjects.com/afts/file/xIEoQJfoxOsAAAAAgNAAAAgAetugAQFr',
  fill: '#75c3e2',
});

await map.addComponent({
  id: 'scale',
  type: 'scale',
  position: 'bottom-left',
  offsetX: 16,
  offsetY: -16,
  maxWidth: 140,
  unit: 'metric',
});
```
