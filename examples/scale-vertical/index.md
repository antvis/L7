# Vertical scale bar

Show a vertical distance scale along the map’s right edge.

Category: Components
Run online: https://l7.antv.vision/examples/scale-vertical/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [8, 50],
      zoom: 5,
      viewMode: '2D',
      zooms: [3, 20],
      showOversea: true,
      mapStyle: 'amap://styles/whitesmoke',
    }),
});

await map.addLayer({
  id: 'line',
  type: 'line',
  // Natural Earth river and lake centerlines with names and scale ranks.
  data: 'https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@v5.1.2/geojson/ne_10m_rivers_lake_centerlines.geojson',
  strokeWidth: 2.2,
  stroke: '#91e2db',
});

await map.addComponent({
  id: 'scale',
  type: 'scale',
  position: 'right',
  offsetX: -20,
  maxWidth: 135,
  unit: 'metric',
});
```
