import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [14, 48], zoom: 3.05, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#324657',
});

await map.addLayer({
  id: 'point',
  type: 'point',
  data: '/example-data/ports.geojson',
  getRadius: 3,
  getFillColor: '#82e6d2',
});

await map.addComponent({
  id: 'control',
  type: 'control',
  offsetX: -14,
  offsetY: 14,
});
