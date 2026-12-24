# 添加与移除机场图层

通过 getLayer 查询图层，在同一按钮中切换添加与移除。

分类: 图层
在线运行: https://l7.antv.vision/zh/examples/layer-lifecycle/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [1, 46],
      zoom: 4.9,
      viewMode: '2D',
      zooms: [3, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

const airports = {
  id: 'airports',
  type: 'point',
  stroke: '#172842',
  strokeWidth: 1,
  // OurAirports point data with airport names, codes, and categories.
  data: 'https://mdn.alipayobjects.com/afts/file/Bf0PTbEDb7EAAAAAgBAAAAgAetugAQFr',
  radius: 5,
  fill: '#faca8f',
};
await map.addLayer(airports);

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'toggle-airports',
      label: 'Add or remove airports',
      icon: 'Airports',
      async onClick({ map }) {
        if (map.getLayer('airports')) map.removeLayer('airports');
        else await map.addLayer(airports);
      },
    },
  ],
});
```
