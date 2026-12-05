import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [6.85, 45.85], zoom: 9.65, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#524257',
});

await map.addLayer({
  id: 'cog',
  type: 'cog',
  data: '/example-data/alps-relief.tif',
  maxSize: 256,
  opacity: 0.84,
});
