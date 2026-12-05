import { Map } from '@antv/l7';

// Adapted from MapLibre GL JS Data-driven circles: https://maplibre.org/maplibre-gl-js/docs/examples/data-driven-circle-colors/

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [-122, 39], zoom: 4.1, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#243950',
});

await map.addLayer({
  id: 'point',
  type: 'point',
  data: '/example-data/earthquakes.geojson',
  getRadius: {
    field: 'magnitude',
    scale: { type: 'sqrt', domain: [0, 7], range: [1.8, 14], clamp: true },
  },
  getFillColor: '#f7aa70',
  opacity: 0.72,
});
