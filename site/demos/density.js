import { Map, tdtStyle } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// The L7 2.x browser demo registration: https://github.com/antvis/L7/blob/master/site/examples/tile/basemap/demo/wmts.ts
const token = 'b72aa81ac2b3cae941d1eb213499e15e';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [0, 0],
      zoom: 1,
      renderWorldCopies: false,
      style: tdtStyle(token, 'terrain'),
    }),
});
await map.ready;
map.fitBounds(
  [
    [96, 19],
    [129, 44],
  ],
  { padding: 20 },
);

await map.addLayer({
  id: 'density',
  type: 'heatmap',
  data: '/example-data/cities.geojson',
  getWeight: {
    field: 'population',
    scale: { type: 'sqrt', domain: [0, 20_000_000], range: [1, 10], clamp: true },
  },
  radiusPixels: 32,
  intensity: 0.05,
  colorRange: ['#34599500', '#3a7eae', '#57c79f', '#ffe285', '#f68358'],
});
