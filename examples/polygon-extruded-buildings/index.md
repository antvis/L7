# Extruded Manhattan buildings

Extrude building footprints by their recorded heights.

Category: Layers
Run online: https://l7.antv.vision/examples/polygon-extruded-buildings/

```js
import { Map } from '@antv/l7';

// Adapted from deck.gl PolygonLayer: https://deck.gl/docs/api-reference/layers/polygon-layer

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
  id: 'polygon',
  type: 'polygon',
  // Overture Maps building footprints and heights for Manhattan.
  data: 'https://mdn.alipayobjects.com/afts/file/1cEsQbgo4WIAAAAAgDAAAAgAetugAQFr',
  elevation: { field: 'height' },
  fill: {
    field: 'height',
    scale: {
      type: 'threshold',
      domain: [40, 95, 170],
      range: ['#3a7c99', '#63aab5', '#87d1c3', '#f0d59e'],
    },
  },
});
```
