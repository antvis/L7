# 旧金山 S2 格网挤出

使用 deck.gl 的旧金山 S2 样本，以颜色和高度显示示例指标。数值仅供演示，不代表实际统计。

分类: 图层
在线运行: https://l7.antv.vision/zh/examples/s2-san-francisco/

```js
import { Map } from '@antv/l7';

const container = document.getElementById('map');
const zoom = 10.7 + Math.min(0, Math.log2(container.clientWidth / 600));
const map = new Map({
  container,
  map: {
    type: 'none', center: [-122.435, 37.765], zoom,
    pitch: 44, bearing: -18, backgroundColor: '#d8e9ed',
  },
  tooltip: ({ featureId, properties }) => `S2 ${featureId} | Value ${properties.value.toFixed(3)}`,
});

await map.addLayer({
  id: 'coast', type: 'polygon', data: '/example-data/sf-bay-land.geojson', fill: '#f3f3e8',
});

// deck.gl's example S2 tokens and illustrative values, not measured statistics.
const data = await fetch('/example-data/sf-s2cells.json').then((response) => response.json());
await map.addLayer({
  id: 's2-values', type: 's2', data, field: 'token', pickable: true,
  elevation: { field: 'value', scale: { type: 'linear', domain: [0, 1], range: [30, 1100] } },
  fill: {
    field: 'value',
    scale: { type: 'linear', domain: [0, 1], range: ['#6bc5be', '#167798', '#383f76'] },
  },
  hover: { fill: '#e8af56' },
});
```
