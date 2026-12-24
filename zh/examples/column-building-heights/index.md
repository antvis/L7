# 纽约建筑高度柱图

在楼宇中心绘制高度柱，比较曼哈顿天际线。

分类: 图层
在线运行: https://l7.antv.vision/zh/examples/column-building-heights/

```js
import { Map } from '@antv/l7';

// Adapted from deck.gl ColumnLayer: https://deck.gl/docs/api-reference/layers/column-layer

// Manhattan building footprint centers with heights from Overture Maps.
const rows = await fetch('https://mdn.alipayobjects.com/afts/file/EzVlSqBT30sAAAAAZ6AAAAgAetugAQFr').then((response) =>
  response.json(),
);
const features = rows.map(({ longitude, latitude, height }) => ({
  type: 'Feature',
  geometry: { type: 'Point', coordinates: [longitude, latitude] },
  properties: { height },
}));

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-74.005, 40.714],
      zoom: 14.15,
      viewMode: '3D',
      pitch: 54,
      rotation: -22,
      maxPitch: 54,
      zooms: [7, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'column',
  type: 'column',
  data: { type: 'FeatureCollection', features },
  elevation: { field: 'height' },
  radius: 12,
  fill: { field: 'height', scale: { type: 'linear', range: ['#2d769e', '#a4f5dc'] } },
  stroke: '#c0ede5ad',
  strokeWidth: 1,
});
```
