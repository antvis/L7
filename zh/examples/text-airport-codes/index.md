# 机场三字代码

在主要机场位置标出 IATA 三字代码。

分类: 图层
在线运行: https://l7.antv.vision/zh/examples/text-airport-codes/

```js
import { Map } from '@antv/l7';

// OurAirports point data with airport names, codes, and categories.
const data = await fetch('https://mdn.alipayobjects.com/afts/file/Bf0PTbEDb7EAAAAAgBAAAAgAetugAQFr').then((response) => response.json());
const majorAirports = {
  ...data,
  features: data.features.filter(
    ({ properties }) => properties.code && properties.kind === 'Major airport',
  ),
};

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-1, 49],
      zoom: 5.6,
      viewMode: '2D',
      zooms: [3, 20],
      showOversea: true,
      mapStyle: 'amap://styles/whitesmoke',
    }),
});

await map.addLayer({
  id: 'airports',
  type: 'point',
  data: majorAirports,
  radius: 2.5,
  fill: '#243d53',
});
await map.addLayer({
  id: 'text',
  type: 'text',
  data: majorAirports,
  text: { field: 'code' },
  fontSize: 14,
  fill: '#243d53',
  anchor: [0, 0.5],
  offset: [6, 0],
  haloColor: '#eff5ec',
});
```
