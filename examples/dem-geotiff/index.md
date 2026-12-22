# Build terrain from a COG

Use the first COG band as elevation and drape the relief image over it.

Category: Data
Run online: https://l7.antv.vision/examples/dem-geotiff/

```js
import { Map } from '@antv/l7';
import '@antv/l7/loaders/cog';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [6.85, 45.83],
      zoom: 9.7,
      viewMode: '3D',
      pitch: 52,
      rotation: -22,
      maxPitch: 52,
      zooms: [7, 20],
      showOversea: true,
      mapStyle: 'amap://styles/whitesmoke',
    }),
});

await map.addLayer({
  id: 'terrain',
  type: 'terrain',
  // Georeferenced Alpine elevation raster derived from Mapzen Terrain Tiles.
  data: 'https://mdn.alipayobjects.com/afts/file/JaG-Qavs7MkAAAAAS0AAAAgAetugAQFr',
  // Alpine hillshade image derived from Mapzen Terrain Tiles.
  image: 'https://mdn.alipayobjects.com/afts/file/LVABTphrpZAAAAAAR5AAAAgAetugAQFr',
  elevationScale: 1.6,
});
```
