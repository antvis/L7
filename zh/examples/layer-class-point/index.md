# GeoArrow 散点图

将 GeoArrow 表传入点图层配置，按城市属性设置点大小。

分类: 图层
在线运行: https://l7.antv.vision/zh/examples/layer-class-point/

```js
import { Map, tableFromGeoJSON } from '@antv/l7';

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

// GeoNames city locations with names, population counts, and capital flags.
const data = await fetch('https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr').then((response) => response.json());

await map.addLayer({
  id: 'cities',
  type: 'point',
  data: tableFromGeoJSON(data),
  radius: ({ properties }) => (properties.capital ? 7 : 4),
  fill: '#97d9ef',
});
```
