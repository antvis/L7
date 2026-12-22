# 矢量瓦片水系样式

分别为矢量瓦片中的河流和湖泊设置线宽与填充。

分类: 图层
在线运行: https://l7.antv.vision/zh/examples/mvt-hydrography-style/

```js
import { Map } from '@antv/l7';

// OpenFreeMap MVT tiles built from OpenStreetMap data.
const tiles = 'https://tiles.openfreemap.org/planet/latest/{z}/{x}/{y}.pbf';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [19, 43],
      zoom: 5.4,
      viewMode: '2D',
      zooms: [4, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'mvt',
  type: 'mvt',
  data: { tiles, maxTileZoom: 14 },
  sourceLayer: ['waterway', 'water'],
  filter: (properties, sourceLayer) => sourceLayer === 'waterway' || properties.class === 'lake',
  line: { strokeWidth: 2.8, stroke: '#67d1e2' },
  polygon: { fill: '#499bbf' },
});
```
