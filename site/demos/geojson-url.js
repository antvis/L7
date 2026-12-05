import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [6, 24], zoom: 0.8, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#263d51',
});

await map.addLayer({
  id: 'point',
  type: 'point',
  data: '/example-data/ports.geojson',
  getRadius: 3,
  getFillColor: '#7fe2c9',
});
