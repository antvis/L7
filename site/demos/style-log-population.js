import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [22, 17], zoom: 2.0, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#4d435b',
});

await map.addLayer({
  id: 'point',
  type: 'point',
  data: '/example-data/cities.geojson',
  getRadius: {
    field: 'population',
    scale: { type: 'log', domain: [100_000, 30_000_000], range: [2, 14], clamp: true },
    fallback: 2,
  },
  getFillColor: '#f6a9a3',
  opacity: 0.8,
});
