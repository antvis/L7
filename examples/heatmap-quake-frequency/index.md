# Alaska earthquake density

Map the density of Alaska earthquakes by counting each event equally.

Category: Layers
Run online: https://l7.antv.vision/examples/heatmap-quake-frequency/

```js
import { Map } from '@antv/l7';

// Adapted from MapLibre GL JS Heatmap: https://maplibre.org/maplibre-gl-js/docs/examples/create-a-heatmap-layer/

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-151, 62],
      zoom: 4.75,
      viewMode: '2D',
      zooms: [4, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'heatmap',
  type: 'heatmap',
  // USGS snapshot of M2.5+ earthquakes with location, depth, and magnitude.
  data: 'https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr',
  radius: 24,
  intensity: 0.08,
  colorRamp: ['#16436400', '#3476ab', '#71d5ce', '#fee891', '#fa826a'],
});
```
