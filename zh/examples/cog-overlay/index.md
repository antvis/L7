# COG 山体阴影叠加

在独立地图上半透明叠加阿尔卑斯山的 COG 阴影影像。

分类: 图层
在线运行: https://l7.antv.vision/zh/examples/cog-overlay/

```js
import { Map } from '@antv/l7';
import '@antv/l7/loaders/cog';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [6.85, 45.85],
      zoom: 10.65,
      viewMode: '2D',
      zooms: [7, 20],
      showOversea: true,
      mapStyle: 'amap://styles/normal',
    }),
});

await map.addLayer({
  id: 'cog',
  type: 'cog',
  // Alpine hillshade packaged as a georeferenced RGB COG.
  data: 'https://mdn.alipayobjects.com/afts/file/6mT-SaNkjVcAAAAAT3AAAAgAetugAQFr',
  maxSize: 256,
  opacity: 0.84,
});
```
