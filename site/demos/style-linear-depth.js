import { Map } from '@antv/l7';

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
  id: 'point',
  type: 'point',
  data: '/example-data/earthquakes.geojson',
  getRadius: 5,
  getFillColor: {
    field: 'depth',
    scale: { type: 'linear', domain: [0, 180], range: ['#81dece', '#ff9575'], clamp: true },
  },
  opacity: 0.76,
});
