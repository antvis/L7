# 跨比例尺查看美国城市

一键在全国视图和都市尺度之间切换。

分类: 底图
在线运行: https://l7.antv.vision/zh/examples/camera-zoom/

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
      mapStyle: 'amap://styles/whitesmoke',
    }),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  // GeoNames city locations with names, population counts, and capital flags.
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  radius: 4,
  fill: '#b2404a',
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'country',
      label: 'United States',
      icon: 'US',
      onClick: ({ map }) => map.setCamera({ longitude: -98, latitude: 39, zoom: 2.85 }),
    },
    {
      id: 'metro',
      label: 'New York',
      icon: 'NY',
      onClick: ({ map }) => map.setCamera({ longitude: -74, latitude: 40.7, zoom: 8 }),
    },
  ],
});
```
