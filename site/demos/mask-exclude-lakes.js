import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [-87, 46], zoom: 4.1, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#385b5c',
});

await map.addLayer({
  id: 'point',
  type: 'point',
  data: '/example-data/ports.geojson',
  getRadius: 6,
  getFillColor: '#ffc981',
});

await map.addLayer({
  id: 'mask',
  type: 'mask',
  data: '/example-data/lakes.geojson',
  targetIds: ['point'],
  clipMode: 'outside',
});
