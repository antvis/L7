import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [8, 50], zoom: 4.0, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#324657',
});

await map.addLayer({
  id: 'line',
  type: 'line',
  data: '/example-data/rivers.geojson',
  getWidth: 2.2,
  getColor: '#91e2db',
});

await map.addComponent({
  id: 'scale',
  type: 'scale',
  position: 'right',
  offsetX: -20,
  maxWidth: 135,
  unit: 'metric',
});
