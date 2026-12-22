# Globe popup visibility

Rotate the globe to see a popup disappear as its landmark moves behind the globe.

Category: Components
Run online: https://l7.antv.vision/examples/popup-globe-visibility/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'globe', center: [146, 30], zoom: -0.05 },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  // Natural Earth generalized land polygons for the global basemap.
  data: '/world-land.geojson',
  fill: '#427069',
});

await map.addLayer({
  id: 'cities',
  type: 'point',
  // GeoNames city locations with names, population counts, and capital flags.
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  radius: 5,
  fill: '#86d3bb',
});

await map.addComponent({
  id: 'tokyo',
  type: 'popup',
  coordinates: [139.69, 35.69],
  content: 'Tokyo',
  closeButton: false,
  offsetY: -14,
});

await map.addComponent({
  id: 'sf',
  type: 'popup',
  coordinates: [-122.42, 37.77],
  content: 'San Francisco',
  closeButton: false,
  offsetY: -14,
});
```
