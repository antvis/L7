# 北京地铁虚线

按线路名称为历史地铁数据着色。缩放地图，观察虚线跨折点延续，并保持 5 像素线段和 5 像素间隔。

分类: 图层
在线运行: https://l7.antv.vision/zh/examples/line-beijing-subway-dash/

```js
import { Map } from '@antv/l7';

// Load the AMap JS API with your own key and security configuration when running this example standalone.
const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [116.3956, 39.9392],
      viewMode: '2D',
      mapStyle: 'amap://styles/dark',
    }),
});
await map.ready;
map.fitBounds([[116.10, 39.67], [116.69, 40.21]], { padding: 24 });

await map.addLayer({
  id: 'subway-lines',
  type: 'line',
  // OpenStreetMap Beijing subway routes converted to GCJ-02 for AMap.
  data: 'https://mdn.alipayobjects.com/afts/file/Y1wASo4MeiMAAAAAVMAAAAgAetugAQFr',
  strokeWidth: 1.5,
  strokeDasharray: [5, 5],
  stroke: {
    field: '标准名称',
    scale: { type: 'ordinal', range: ['#5B8FF9', '#5CCEA1', '#F6BD16'] },
  },
});
```
