# Raster tile overzoom

Zoom past the source zoom of a single z=0 world tile.

Category: Layers
Run online: https://l7.antv.vision/examples/raster-tile-overzoom/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [6, 24],
      zoom: 2,
      viewMode: '2D',
      zooms: [2.5, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'raster-tile',
  type: 'raster-tile',
  // Natural Earth land rendered as one zoom-0 Web Mercator tile.
  data: 'https://mdn.alipayobjects.com/afts/file/sp6ZTYa8ggMAAAAARXAAAAgAetugAQFr' + '#{z}/{x}/{y}',
  maxTileZoom: 0,
  opacity: 0.52,
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: ['zoom-in', 'zoom-out', 'reset-view'],
});
```
