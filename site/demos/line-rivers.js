import { Map } from '@antv/l7';

// Adapted from MapLibre GL JS Add a GeoJSON line: https://maplibre.org/maplibre-gl-js/docs/examples/add-a-geojson-line/

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [14, 48], zoom: 3.05, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#243950',
});

await map.addLayer({
  id: 'line',
  type: 'line',
  data: '/example-data/rivers.geojson',
  getColor: '#70dddc',
  getWidth: 2.6,
});
