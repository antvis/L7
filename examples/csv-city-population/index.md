# City population from CSV

Turn coordinates and population from a numeric CSV into point features.

Category: Data
Run online: https://l7.antv.vision/examples/csv-city-population/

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

// GeoNames city coordinates and population counts in CSV format.
const csv = await fetch('https://mdn.alipayobjects.com/afts/file/AbpYSYAfFcIAAAAAbqAAAAgAetugAQFr').then((response) => response.text());
const features = csv
  .trim()
  .split('\n')
  .slice(1)
  .map((row) => {
    const [longitude, latitude, population] = row.split(',').map(Number);
    return {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [longitude, latitude] },
      properties: { population },
    };
  });

await map.addLayer({
  id: 'point',
  type: 'point',
  stroke: '#302419',
  strokeWidth: 0.8,
  data: { type: 'FeatureCollection', features },
  radius: { field: 'population', scale: { type: 'sqrt', range: [2, 13] } },
  fill: '#ffd880',
  opacity: 0.82,
});
```
