# 加载高程点云 PLY

读取从阿尔卑斯山高程采样得到的 RGB 点云。

分类: 数据
在线运行: https://l7.antv.vision/zh/examples/point-cloud-ply/

```js
import { Map } from '@antv/l7';
import '@antv/l7/loaders/point-cloud';

// Adapted from deck.gl Point cloud: https://deck.gl/docs/api-reference/layers/point-cloud-layer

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

await map.addLayer({
  id: 'point-cloud',
  type: 'point-cloud',
  // Colored point cloud sampled from Alpine elevation and hillshade data.
  data: 'https://mdn.alipayobjects.com/afts/file/jdYHRrJadRIAAAAARTAAAAgAetugAQFr',
  coordinates: [6.85547, 45.82826],
  radius: 1.5,
});
```
