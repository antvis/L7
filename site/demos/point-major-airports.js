import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [14, 48], zoom: 3.05, wrapLongitude: false },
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
  data: '/example-data/airports.geojson',
  getRadius: ({ properties }) => (properties.kind === 'Major airport' ? 6 : 2.5),
  getFillColor: ({ properties }) => (properties.kind === 'Major airport' ? '#ffd785' : '#66a8bc'),
  opacity: 0.85,
});
