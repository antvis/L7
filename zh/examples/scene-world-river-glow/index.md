# 北美河网光点图

用河道采样点描绘北美主要河网，放大可沿光点查看河流走向。

分类: 场景地图
在线运行: https://l7.antv.vision/zh/examples/scene-world-river-glow/

```js
import { Map, tableFromGeoJSON } from '@antv/l7';

// Natural Earth river and lake centerlines with names and scale ranks.
const { features: rivers } = await fetch('https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@v5.1.2/geojson/ne_10m_rivers_lake_centerlines.geojson').then((response) => response.json());
const features = rivers.flatMap(({ geometry }) => geometry.coordinates.flat().map((coordinates) => ({
  type: 'Feature',
  geometry: { type: 'Point', coordinates },
})));
const points = tableFromGeoJSON({ type: 'FeatureCollection', features });

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-95, 40.5],
      zoom: 4.6,
      viewMode: '2D',
      zooms: [2.8, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'river-halo',
  type: 'point',
  data: points,
  radius: 2.2,
  fill: '#1fb6d0',
  opacity: 0.07,
});

await map.addLayer({
  id: 'river-points',
  type: 'point',
  data: points,
  radius: 0.68,
  fill: '#87fae7',
  opacity: 0.39,
});
```
