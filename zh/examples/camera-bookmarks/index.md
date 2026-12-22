# 欧洲城市书签

点击按钮切换里斯本、巴黎和罗马。

分类: 底图
在线运行: https://l7.antv.vision/zh/examples/camera-bookmarks/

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
      mapStyle: 'amap://styles/normal',
    }),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  // GeoNames city locations with names, population counts, and capital flags.
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  radius: 4,
  fill: '#ffcf82',
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'lisbon',
      label: 'Lisbon',
      icon: 'Lisbon',
      onClick: ({ map }) => map.setCenter([-9.14, 38.72]),
    },
    {
      id: 'paris',
      label: 'Paris',
      icon: 'Paris',
      onClick: ({ map }) => map.setCenter([2.35, 48.86]),
    },
    { id: 'rome', label: 'Rome', icon: 'Rome', onClick: ({ map }) => map.setCenter([12.5, 41.9]) },
  ],
});
```
