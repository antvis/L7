# City labels from GeoArrow

Convert cities to a GeoArrow table and read the names in a text layer.

Category: Data
Run online: https://l7.antv.vision/examples/arrow-urban-labels/

```js
import { Map, tableFromGeoJSON } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [14, 48],
      zoom: 4.05,
      viewMode: '2D',
      zooms: [3, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

// GeoNames city locations with names, population counts, and capital flags.
const data = await fetch('https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr').then((response) => response.json());

const table = tableFromGeoJSON({
  ...data,
  features: data.features.filter(({ properties }) => properties.population > 2_800_000),
});

await map.addLayer({
  id: 'text',
  type: 'text',
  data: table,
  text: { field: 'name' },
  fontSize: 15,
  fill: '#f7e7b7',
  haloColor: '#1d2e45',
});
```
