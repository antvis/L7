import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [-122, 39], zoom: 4.1, wrapLongitude: false },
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
    field: 'magnitude',
    scale: { type: 'threshold', domain: [2, 4], range: ['#7b93cc', '#ffd37c', '#ff887a'] },
  },
  opacity: 0.73,
});
