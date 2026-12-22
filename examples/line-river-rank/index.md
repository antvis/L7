# North American river hierarchy

Drive line widths from Natural Earth ranks to separate larger rivers from smaller tributaries.

Category: Layers
Run online: https://l7.antv.vision/examples/line-river-rank/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-98, 39],
      zoom: 3.85,
      viewMode: '2D',
      zooms: [2.8, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'line',
  type: 'line',
  // Natural Earth river and lake centerlines with names and scale ranks.
  data: 'https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@v5.1.2/geojson/ne_10m_rivers_lake_centerlines.geojson',
  strokeWidth: { field: 'scalerank', scale: { type: 'threshold', domain: [3, 6], range: [4, 2, 0.9] } },
  stroke: '#79d4ff',
  opacity: 0.86,
});
```
