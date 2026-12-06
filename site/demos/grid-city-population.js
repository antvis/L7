import { Map, tdtStyle } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// The L7 2.x browser demo registration: https://github.com/antvis/L7/blob/master/site/examples/tile/basemap/demo/wmts.ts
const token = 'b72aa81ac2b3cae941d1eb213499e15e';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [112, 31],
      zoom: 2.7,
      renderWorldCopies: false,
      style: tdtStyle(token, 'vector'),
    }),
});

await map.addLayer({
  id: 'grid',
  type: 'grid',
  data: '/example-data/cities.geojson',
  cellSizeMeters: 220_000,
  getWeight: { field: 'population' },
  getFillColor: {
    field: 'weightSum',
    scale: {
      type: 'threshold',
      domain: [2e6, 6e6, 15e6],
      range: ['#426b8c', '#62a3b3', '#f0a67a', '#ffe496'],
    },
  },
});
