# 2024 global night lights GeoTIFF

Georeferenced GeoTIFF of the 2024 nighttime lights, drawn by the COG layer over a dark basemap.

Category: Data
Run online: https://l7.antv.vision/examples/raster-night-lights/

```js
import { Map } from '@antv/l7';
import '@antv/l7/loaders/cog';

// 2024 global NPP-VIIRS-like nighttime lights (Harvard Dataverse, CC0),
// converted from the hosted PNG into a tiled COG using the red band as luminance.
// The COG layer applies a warm glow ramp against the dark basemap.

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [105, 30],
      zoom: 3,
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'night-lights',
  type: 'cog',
  // 2024 global VIIRS-like night lights COG with relative brightness values.
  data: 'https://mdn.alipayobjects.com/afts/file/TeNcRIMn6dMAAAAAYIAAAAgAetugAQFr/original',
  blockSize: 256 * 1024,
  analysis: {
    operation: 'band',
    bands: [0],
    domain: [0, 255],
    colorRamp: ['#020617', '#0b2545', '#e8a020', '#fff3c4'],
  },
  opacity: 0.92,
});
```
