# Magnitude-weighted earthquakes

Weight the earthquake heatmap by magnitude to emphasize strong-event concentrations.

Category: Layers
Run online: https://l7.antv.vision/examples/heatmap-quake-weight/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-122, 39],
      zoom: 5.1,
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
  weight: ({ properties }) => Math.max(0, properties.magnitude),
  radius: 28,
  intensity: 0.042,
  colorRamp: ['#28163800', '#704083', '#d3678e', '#ffb57d', '#fff0ab'],
});
```
