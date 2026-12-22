# Read an elevation grid

Load a regular elevation grid into a rotatable 3D surface.

Category: Data
Run online: https://l7.antv.vision/examples/dem-grid/

```js
import { Map } from '@antv/l7';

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
      mapStyle: 'amap://styles/normal',
    }),
});

// Regular grid of Alpine elevations in meters, derived from Mapzen Terrain Tiles.
const terrain = await fetch('https://mdn.alipayobjects.com/afts/file/UxveT5vUDxwAAAAAQbAAAAgAetugAQFr').then((response) => response.json());

await map.addLayer({
  id: 'terrain',
  type: 'terrain',
  data: terrain,
  fill: '#99c5bd',
  elevationScale: 1.6,
});
```
