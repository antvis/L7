import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [-123, 37.9], zoom: 6.9, wrapLongitude: false },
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
  getRadius: 5,
  getFillColor: '#f1c480',
});

await map.addComponent({
  id: 'metric',
  type: 'scale',
  position: 'bottom-left',
  offsetX: 16,
  offsetY: -16,
  unit: 'metric',
});

await map.addComponent({
  id: 'imperial',
  type: 'scale',
  position: 'bottom-right',
  offsetX: -16,
  offsetY: -16,
  unit: 'imperial',
});
