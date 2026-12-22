# 地标弹窗

让地标弹窗在拖拽和缩放时跟随经纬度。

分类: 组件
在线运行: https://l7.antv.vision/zh/examples/popup-landmark/

```js
import { Map } from '@antv/l7';

// Adapted from Leaflet Opening a popup: https://leafletjs.com/examples/quick-start/

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [2.35, 48.86],
      zoom: 6,
      viewMode: '2D',
      zooms: [3, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'cities',
  type: 'point',
  // GeoNames city locations with names, population counts, and capital flags.
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  radius: 5,
  fill: '#86d3bb',
});

await map.addComponent({
  id: 'note',
  type: 'popup',
  coordinates: [2.2945, 48.8584],
  content: 'Eiffel Tower · Paris',
  closeButton: false,
  offsetY: -14,
});
```
