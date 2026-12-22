# Wrap the date line

Pan over the Pacific and watch cities wrap across the longitude boundary.

Category: Basemaps
Run online: https://l7.antv.vision/examples/camera-dateline/

```js
import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [179, -17],
      zoom: 2.3,
      renderWorldCopies: true,
      minZoom: 2.3,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/liberty',
    }),
});

// GeoNames city locations with names, population counts, and capital flags.
const data = await fetch('https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr').then((response) => response.json());

await map.addLayer({
  id: 'point',
  type: 'point',
  data,
  radius: 7,
  fill: '#b03d52',
});

await map.addComponent({
  id: 'note',
  type: 'popup',
  coordinates: [178.44, -18.14],
  content: 'Suva',
  closeButton: false,
  offsetY: -14,
});
```
