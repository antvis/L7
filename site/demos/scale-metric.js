import { Map } from '@antv/l7';

// Adapted from OpenLayers Scale line: https://openlayers.org/en/latest/examples/scale-line.html

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [-85, 45], zoom: 4.35, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#324657',
});

await map.addLayer({
  id: 'polygon',
  type: 'polygon',
  data: '/example-data/lakes.geojson',
  getFillColor: '#75c3e2',
});

await map.addComponent({
  id: 'scale',
  type: 'scale',
  position: 'bottom-left',
  offsetX: 16,
  offsetY: -16,
  maxWidth: 140,
  unit: 'metric',
});
