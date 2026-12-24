# Points from vector tiles

Read OpenFreeMap city points from vector tiles and color them.

Category: Data
Run online: https://l7.antv.vision/examples/mvt-point-features/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [10, 44],
      zoom: 4,
      viewMode: '2D',
      zooms: [4, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

// OpenFreeMap MVT tiles built from OpenStreetMap data.
const tiles = 'https://tiles.openfreemap.org/planet/latest/{z}/{x}/{y}.pbf';

await map.addLayer({
  id: 'mvt',
  type: 'mvt',
  data: { tiles, maxTileZoom: 14 },
  sourceLayer: 'place',
  filter: (properties) => properties.class === 'city',
  point: { radius: 4, fill: '#e2a5ee', stroke: '#291f37', strokeWidth: 1 },
});
```
