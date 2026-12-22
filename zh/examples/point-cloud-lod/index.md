# 按距离调节点云细节

开启分块 LOD，用按钮对比不同观察距离。

分类: 图层
在线运行: https://l7.antv.vision/zh/examples/point-cloud-lod/

```js
import { Map } from '@antv/l7';
import '@antv/l7/loaders/point-cloud';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [6.85, 45.83],
      zoom: 10,
      viewMode: '3D',
      pitch: 51,
      rotation: 12,
      maxPitch: 51,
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
  radius: 1.9,
  lod: true,
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    { id: 'near', label: 'Near view', icon: 'Near', onClick: ({ map }) => map.setZoom(9.35) },
    { id: 'far', label: 'Far view', icon: 'Far', onClick: ({ map }) => map.setZoom(6.5) },
  ],
});
```
