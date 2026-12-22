# MapLibre vector basemap

Overlay L7 city markers on the OpenFreeMap Liberty street map.

Category: Basemaps
Run online: https://l7.antv.vision/examples/maplibre-basic/

```js
import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// OpenFreeMap styles: https://openfreemap.org/quick_start/
const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [14, 48],
      zoom: 3.05,
      minZoom: 2,
      maxPitch: 0,
      renderWorldCopies: false,
      style: 'https://tiles.openfreemap.org/styles/liberty',
    }),
});

await map.addLayer({
  id: 'cities',
  type: 'point',
  // GeoNames city locations with names, population counts, and capital flags.
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  radius: 3.4,
  fill: '#a53f43',
});
```
