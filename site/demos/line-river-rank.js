import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [-98, 39], zoom: 2.85, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#334b5c',
});

await map.addLayer({
  id: 'line',
  type: 'line',
  data: '/example-data/rivers.geojson',
  getWidth: { field: 'rank', scale: { type: 'threshold', domain: [3, 6], range: [4, 2, 0.9] } },
  getColor: '#79d4ff',
  opacity: 0.86,
});
