import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Adapted from MapLibre GL JS Add a GeoJSON line: https://maplibre.org/maplibre-gl-js/docs/examples/add-a-geojson-line/

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [14, 48],
      zoom: 3.05,
      renderWorldCopies: false,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

await map.addLayer({
  id: 'line',
  type: 'line',
  data: '/example-data/rivers.geojson',
  getColor: '#70dddc',
  getWidth: 2.6,
});
