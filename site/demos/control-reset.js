import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'globe', center: [23, 15], zoom: -0.05 },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#326c73',
});

await map.addLayer({
  id: 'cities',
  type: 'point',
  data: '/example-data/cities.geojson',
  getRadius: 5,
  getFillColor: '#86d3bb',
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'bottom-right',
  offsetX: -14,
  offsetY: -14,
  buttons: ['reset-view'],
});
