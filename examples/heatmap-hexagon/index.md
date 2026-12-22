# Hexagon 3D heatmap

Aggregate global earthquakes into hexagons where color and height both encode event counts.

Category: Layers
Run online: https://l7.antv.vision/examples/heatmap-hexagon/

```js
import { Map } from '@antv/l7';

// Hexagon-aggregated heatmap: global earthquakes binned into hexagonal cells,
// with color and height driven by the per-cell event count.

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [140, -8],
      zoom: 2.35,
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'heatmap-hexagon',
  type: 'hexagon',
  // USGS snapshot of M2.5+ earthquakes with location, depth, and magnitude.
  data: 'https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr',
  radius: 320_000,
  fill: {
    field: 'count',
    scale: {
      type: 'threshold',
      domain: [10, 40, 120],
      range: ['#22577a', '#38a3a5', '#f6c174', '#ef6351'],
    },
  },
  opacity: 0.9,
});
```
