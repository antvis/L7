# MVT 点要素

读取 OpenFreeMap 矢量瓦片中的城市点并分配颜色。

分类: 数据
在线运行: https://l7.antv.vision/zh/examples/mvt-point-features/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [10, 44],
      zoom: 4,
      viewMode: '2D',
      zooms: [4, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

// OpenFreeMap MVT tiles built from OpenStreetMap data.
const tiles = 'https://tiles.openfreemap.org/planet/latest/{z}/{x}/{y}.pbf';

await map.addLayer({
  id: 'mvt',
  type: 'mvt',
  data: { tiles, maxTileZoom: 14 },
  sourceLayer: 'place',
  filter: (properties) => properties.class === 'city',
  point: { radius: 4, fill: '#e2a5ee', stroke: '#291f37', strokeWidth: 1 },
});
```
