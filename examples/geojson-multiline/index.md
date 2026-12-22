# Merge river lines

Combine Natural Earth river paths into one MultiLineString feature.

Category: Data
Run online: https://l7.antv.vision/examples/geojson-multiline/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-93, 40],
      zoom: 4.3,
      viewMode: '2D',
      zooms: [2.8, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

// Natural Earth river and lake centerlines with names and scale ranks.
const data = await fetch('https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@v5.1.2/geojson/ne_10m_rivers_lake_centerlines.geojson').then((response) => response.json());

const coordinates = data.features.flatMap(({ geometry }) =>
  geometry.type === 'LineString' ? [geometry.coordinates] : geometry.coordinates,
);
const rivers = {
  type: 'FeatureCollection',
  features: [{ type: 'Feature', geometry: { type: 'MultiLineString', coordinates } }],
};

await map.addLayer({
  id: 'line',
  type: 'line',
  data: rivers,
  stroke: '#94e7f0',
  strokeWidth: 2.4,
});
```
