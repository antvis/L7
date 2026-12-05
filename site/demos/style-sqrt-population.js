import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [6, 24], zoom: 0.8, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#32465c',
});

await map.addLayer({
  id: 'point',
  type: 'point',
  data: '/example-data/cities.geojson',
  getRadius: {
    field: 'population',
    scale: { type: 'sqrt', domain: [0, 30_000_000], range: [1.5, 23], clamp: true },
  },
  getFillColor: '#ffc285',
  opacity: 0.76,
});
