# 读取高程数值网格

从规则网格读取高程，并创建可旋转的三维地表。

分类: 数据
在线运行: https://l7.antv.vision/zh/examples/dem-grid/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [6.85, 45.83],
      zoom: 9.7,
      viewMode: '3D',
      pitch: 52,
      rotation: -22,
      maxPitch: 52,
      zooms: [7, 20],
      showOversea: true,
      mapStyle: 'amap://styles/normal',
    }),
});

// Regular grid of Alpine elevations in meters, derived from Mapzen Terrain Tiles.
const terrain = await fetch('https://mdn.alipayobjects.com/afts/file/UxveT5vUDxwAAAAAQbAAAAgAetugAQFr').then((response) => response.json());

await map.addLayer({
  id: 'terrain',
  type: 'terrain',
  data: terrain,
  fill: '#99c5bd',
  elevationScale: 1.6,
});
```
