# Pick cities in vector tiles

Hover a city to see its name. Click to select it, then click again to clear the selection.

Category: Layers
Run online: https://l7.antv.vision/examples/mvt-city-picking/

```js
import { Map } from '@antv/l7';

// OpenFreeMap MVT tiles built from OpenStreetMap data.
const tiles = 'https://tiles.openfreemap.org/planet/latest/{z}/{x}/{y}.pbf';

const map = new Map({
  container: 'map',
  tooltip: ({ layer, properties }) =>
    layer.id === 'mvt' ? String(properties?.['name:en'] ?? properties?.name ?? '') : null,
  map: (container) =>
    new window.AMap.Map(container, {
      center: [14, 48],
      zoom: 4.05,
      viewMode: '2D',
      zooms: [4, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'mvt',
  type: 'mvt',
  data: { tiles, maxTileZoom: 14 },
  sourceLayer: 'place',
  filter: (properties) => properties.class === 'city',
  point: { radius: 6, fill: '#f6c997', stroke: '#fffdf4', strokeWidth: 2 },
  pickable: true,
  hover: { fill: '#fff2bb' },
  selection: { fill: '#ff8b55' },
});
```
