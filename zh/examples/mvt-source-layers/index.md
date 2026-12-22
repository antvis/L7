# 共享 MVT 数据源

从同一个 OpenFreeMap 矢量瓦片源绘制湖泊、水道外框和水道内线。

分类: 数据
在线运行: https://l7.antv.vision/zh/examples/mvt-source-layers/

```js
import { Map } from '@antv/l7';

// Adapted from MapLibre GL JS Add a vector tile source: https://maplibre.org/maplibre-gl-js/docs/examples/add-a-vector-tile-source/

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-94, 41],
      zoom: 4.4,
      viewMode: '2D',
      zooms: [4, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

// OpenFreeMap MVT tiles built from OpenStreetMap data.
const data = {
  tiles: 'https://tiles.openfreemap.org/planet/latest/{z}/{x}/{y}.pbf',
  maxTileZoom: 14,
};

await map.addLayer({
  id: 'lakes',
  type: 'mvt',
  data,
  sourceLayer: 'water',
  filter: (properties) => properties.class === 'lake',
  polygon: { fill: '#3e9fc6' },
});

await map.addLayer({
  id: 'river-casing', type: 'mvt', data, sourceLayer: 'waterway',
  line: { strokeWidth: 4, stroke: '#24576e' },
});
await map.addLayer({
  id: 'rivers', type: 'mvt', data, sourceLayer: 'waterway',
  line: { strokeWidth: 1.8, stroke: '#8ee1ff' },
});
```
