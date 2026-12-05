import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [14, 48], zoom: 3.05, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#3d5279',
});

await map.addLayer({
  id: 'point',
  type: 'point',
  data: '/example-data/cities.geojson',
  getRadius: ({ properties }) => (properties.capital ? 8 : 3.5),
  getFillColor: ({ properties }) => (properties.capital ? '#ffd27e' : '#87aada'),
});
