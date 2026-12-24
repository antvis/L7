# Filter major cities

Filter Natural Earth cities to those with more than five million people.

Category: Data
Run online: https://l7.antv.vision/examples/geojson-feature-filter/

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

// GeoNames city locations with names, population counts, and capital flags.
const data = await fetch('https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr').then((response) => response.json());

const largeCities = {
  ...data,
  features: data.features.filter(({ properties }) => properties.population > 5_000_000),
};

await map.addLayer({
  id: 'point',
  type: 'point',
  stroke: '#251b2b',
  strokeWidth: 1,
  data: largeCities,
  radius: 6,
  fill: '#ff9c6b',
});
```
