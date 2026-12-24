# 球面 S2 地震格网

在地球上查看预聚合到 S2 第 5 级格网的 USGS 地震记录。颜色表示格内地震次数，拾取可查看最大震级。

分类: 图层
在线运行: https://l7.antv.vision/zh/examples/s2-earthquakes/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'globe', center: [-166, 24], zoom: -0.2, backgroundColor: '#101b1b' },
  tooltip: ({ featureId, properties }) =>
    `S2 ${featureId} | ${properties.count} events | Max M${properties.maxMagnitude.toFixed(1)}`,
});

await map.addLayer({
  id: 'land', type: 'polygon', data: '/world-land.geojson', fill: '#53776a',
});

// USGS earthquake catalog snapshot, already grouped into level-5 S2 cells.
const data = await fetch('/example-data/usgs-earthquakes-s2.json').then((response) => response.json());
await map.addLayer({
  id: 'earthquakes', type: 's2', data, field: 'cellId', idFormat: 'uint64', pickable: true,
  fill: {
    field: 'count',
    scale: {
      type: 'threshold', domain: [2, 5, 15, 40],
      range: ['#e0d98b', '#f4bf61', '#f79a48', '#eb6f35', '#d9403d'],
    },
  },
  stroke: '#503624',
  strokeWidth: 1,
  hover: { fill: '#fff4dc' },
});
```
