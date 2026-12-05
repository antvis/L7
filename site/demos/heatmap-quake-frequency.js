import { Map } from '@antv/l7';

// Adapted from MapLibre GL JS Heatmap: https://maplibre.org/maplibre-gl-js/docs/examples/create-a-heatmap-layer/

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [-151, 62], zoom: 3.75, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#243950',
});

await map.addLayer({
  id: 'heatmap',
  type: 'heatmap',
  data: '/example-data/earthquakes.geojson',
  radiusPixels: 24,
  intensity: 0.08,
  colorRange: ['#16436400', '#3476ab', '#71d5ce', '#fee891', '#fa826a'],
});
