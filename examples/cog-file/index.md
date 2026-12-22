# Load a WGS84 COG

Load a georeferenced RGB image of the Alps directly from a COG.

Category: Data
Run online: https://l7.antv.vision/examples/cog-file/

```js
import { Map } from '@antv/l7';
import '@antv/l7/loaders/cog';

// Adapted from MapLibre GL JS Add a COG raster source: https://maplibre.org/maplibre-gl-js/docs/examples/add-a-cog-raster-source/

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [6.85, 45.85],
      zoom: 10.65,
      viewMode: '2D',
      zooms: [7, 20],
      showOversea: true,
      mapStyle: 'amap://styles/whitesmoke',
    }),
});

await map.addLayer({
  id: 'cog',
  type: 'cog',
  // Alpine hillshade packaged as a georeferenced RGB COG.
  data: 'https://mdn.alipayobjects.com/afts/file/6mT-SaNkjVcAAAAAT3AAAAgAetugAQFr',
  maxSize: 256,
});
```
