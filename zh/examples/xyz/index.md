# XYZ 栅格底图

在纽约的街道底图上拖动和缩放，观察不同层级的瓦片加载。

分类: 底图
在线运行: https://l7.antv.vision/zh/examples/xyz/

```js
import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-73.98, 40.73],
      zoom: 10.8,
      minZoom: 5,
      maxPitch: 0,
      renderWorldCopies: false,
      style: {
        version: 8,
        sources: {
          streets: {
            type: 'raster',
            // Humanitarian OpenStreetMap raster tiles for the street basemap.
            tiles: ['https://a.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png'],
            tileSize: 256,
            maxzoom: 19,
            attribution:
              '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> · HOT / <a href="https://www.openstreetmap.fr/">OSM France</a>',
          },
        },
        layers: [{ id: 'streets', type: 'raster', source: 'streets' }],
      },
    }),
});

await map.addComponent({
  id: 'navigation',
  type: 'control',
  position: 'bottom-right',
  offsetX: -16,
  offsetY: -30,
  buttons: ['zoom-in', 'zoom-out', 'reset-view'],
});

await map.addComponent({
  id: 'scale',
  type: 'scale',
  position: 'bottom-left',
  offsetX: 16,
  offsetY: -16,
});
```
