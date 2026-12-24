# Reuse a GeoArrow table

Reuse one GeoArrow table for the markers and text labels.

Category: Data
Run online: https://l7.antv.vision/examples/arrow-reuse-table/

```js
import { Map, tableFromGeoJSON } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-19, 7],
      zoom: 3.4,
      viewMode: '2D',
      zooms: [2.2, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

// GeoNames city locations with names, population counts, and capital flags.
const data = await fetch('https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr').then((response) => response.json());

const table = tableFromGeoJSON({
  ...data,
  features: data.features.filter(({ properties }) => properties.population > 5_000_000),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  stroke: '#2c2738',
  strokeWidth: 1,
  data: table,
  radius: 8,
  fill: '#db7f50',
});

await map.addLayer({
  id: 'text',
  type: 'text',
  data: table,
  text: { field: 'name' },
  fontSize: 13,
  fill: '#fff2c9',
  haloColor: '#39252b',
});
```
