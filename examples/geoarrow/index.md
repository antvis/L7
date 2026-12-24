# GeoJSON to GeoArrow

Convert GeoJSON into columnar data and size points by a numeric property.

Category: Data
Run online: https://l7.antv.vision/examples/geoarrow/

```js
import { Map, tableFromGeoJSON } from '@antv/l7';

const locations = [
  [-9.14, 38.72, 12],
  [-0.13, 51.51, 20],
  [2.35, 48.86, 23],
  [4.9, 52.37, 12],
  [-3.7, 40.42, 17],
  [2.17, 41.39, 15],
  [13.41, 52.52, 19],
  [12.5, 41.9, 16],
  [16.37, 48.21, 11],
  [19.04, 47.5, 9],
  [21.01, 52.23, 12],
  [18.07, 59.33, 13],
  [23.73, 37.98, 15],
  [28.98, 41.01, 26],
  [24.94, 60.17, 8],
  [10.75, 59.91, 9],
];

const data = tableFromGeoJSON({
  type: 'FeatureCollection',
  features: locations.map(([longitude, latitude, value]) => ({
    type: 'Feature',
    geometry: { type: 'Point', coordinates: [longitude, latitude] },
    properties: { value },
  })),
});

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [10, 49],
      zoom: 4,
      viewMode: '2D',
      zooms: [3, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});
await map.ready;
map.fitBounds(
  [
    [-15, 33],
    [34, 64],
  ],
  { padding: 18 },
);

await map.addLayer({
  id: 'locations',
  type: 'point',
  stroke: '#302419',
  strokeWidth: 1,
  data,
  radius: {
    field: 'value',
    scale: { type: 'sqrt', domain: [8, 26], range: [7, 22] },
  },
  fill: '#f4be74',
  opacity: 0.82,
});
```
