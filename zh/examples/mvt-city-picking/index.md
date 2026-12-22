# 拾取矢量瓦片城市

悬停城市点查看名称，点击选中，再点一次取消选择。

分类: 图层
在线运行: https://l7.antv.vision/zh/examples/mvt-city-picking/

```js
import { Map } from '@antv/l7';

// OpenFreeMap MVT tiles built from OpenStreetMap data.
const tiles = 'https://tiles.openfreemap.org/planet/latest/{z}/{x}/{y}.pbf';

const map = new Map({
  container: 'map',
  tooltip: ({ layer, properties }) =>
    layer.id === 'mvt' ? String(properties?.['name:en'] ?? properties?.name ?? '') : null,
  map: (container) =>
    new window.AMap.Map(container, {
      center: [14, 48],
      zoom: 4.05,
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
  sourceLayer: 'place',
  filter: (properties) => properties.class === 'city',
  point: { radius: 6, fill: '#f6c997', stroke: '#fffdf4', strokeWidth: 2 },
  pickable: true,
  hover: { fill: '#fff2bb' },
  selection: { fill: '#ff8b55' },
});
```
