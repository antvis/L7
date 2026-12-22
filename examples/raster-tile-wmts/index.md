# WMTS raster tiles

Map XYZ coordinates to WMTS GetTile parameters to display NASA Blue Marble imagery from GIBS.

Category: Layers
Run online: https://l7.antv.vision/examples/raster-tile-wmts/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [14, 41], zoom: 4 },
});

const endpoint = 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/wmts.cgi';
const params = new URLSearchParams({
  SERVICE: 'WMTS',
  REQUEST: 'GetTile',
  VERSION: '1.0.0',
  LAYER: 'BlueMarble_ShadedRelief_Bathymetry',
  STYLE: 'default',
  FORMAT: 'image/jpeg',
  TILEMATRIXSET: 'GoogleMapsCompatible_Level8',
});

await map.addLayer({
  id: 'blue-marble',
  type: 'raster-tile',
  // Keep the XYZ placeholders outside URLSearchParams so the braces stay unescaped.
  data: `${endpoint}?${params}&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}`,
  maxTileZoom: 8,
});

await map.addComponent({
  id: 'navigation',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: ['zoom-in', 'zoom-out', 'reset-view'],
});
```
