import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [6, 24], zoom: 0.8, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#263d51',
});

// This small Natural Earth tileset contains the z=0 world tile.
const tiles = '/example-data/world.pbf' + '#{z}/{x}/{y}';

await map.addLayer({
  id: 'mvt',
  type: 'mvt',
  data: tiles,
  maxZoom: 0,

  sourceLayer: 'cities',
  getPointRadius: 4,
  getPointColor: '#e2a5ee',
});
