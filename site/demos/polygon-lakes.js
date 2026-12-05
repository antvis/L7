import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [-85, 45], zoom: 4.45, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#c5d1b4',
});

await map.addLayer({
  id: 'polygon',
  type: 'polygon',
  data: '/example-data/lakes.geojson',
  getFillColor: '#3287b6',
});
