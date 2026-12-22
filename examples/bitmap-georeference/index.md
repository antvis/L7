# Georeference an image

Place the Alps shaded relief image using its geographic bounds.

Category: Data
Run online: https://l7.antv.vision/examples/bitmap-georeference/

```js
import { Map } from '@antv/l7';

// Adapted from OpenLayers Static Image: https://openlayers.org/en/latest/examples/static-image.html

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
  id: 'bitmap',
  type: 'bitmap',
  // Alpine hillshade image derived from Mapzen Terrain Tiles.
  image: 'https://mdn.alipayobjects.com/afts/file/LVABTphrpZAAAAAAR5AAAAgAetugAQFr',
  bounds: [6.6796875, 45.583289756, 7.03125, 46.073230625],
});
```
