import { Map, tdtStyle } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Browser demo token from L7 2.x: https://github.com/antvis/L7/blob/master/site/examples/tile/basemap/demo/wmts.ts
const token = 'b72aa81ac2b3cae941d1eb213499e15e';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [116.4, 37],
      zoom: 3.5,
      style: tdtStyle(token, 'terrain'),
    }),
});

await map.addLayer({
  id: 'cities',
  type: 'point',
  data: '/example-data/cities.geojson',
  getRadius: 3,
  getFillColor: '#723e56',
});
