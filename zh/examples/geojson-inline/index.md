# 内联港口数据

用一份内联 FeatureCollection 描绘北海的三个港口。

分类: 数据
在线运行: https://l7.antv.vision/zh/examples/geojson-inline/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [3, 53.4],
      zoom: 5.5,
      viewMode: '2D',
      zooms: [3, 20],
      showOversea: true,
      mapStyle: 'amap://styles/normal',
    }),
});

const data = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [4.48, 51.91] },
      properties: { name: 'Rotterdam' },
    },
    {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [9.97, 53.54] },
      properties: { name: 'Hamburg' },
    },
    {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [-0.32, 53.73] },
      properties: { name: 'Hull' },
    },
  ],
};

await map.addLayer({
  id: 'point',
  type: 'point',
  stroke: '#513b29',
  strokeWidth: 1,
  data,
  radius: 10,
  fill: '#f4b970',
});

await map.addComponent({
  id: 'note',
  type: 'popup',
  coordinates: [4.48, 51.91],
  content: 'Rotterdam',
  closeButton: false,
  offsetY: -14,
});
```
