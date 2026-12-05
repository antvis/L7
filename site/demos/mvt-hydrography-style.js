import { Map } from '@antv/l7';

// This small Natural Earth tileset contains the z=0 world tile.
const tiles = '/example-data/world.pbf' + '#{z}/{x}/{y}';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [19, 43], zoom: 3.4, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#37544b',
});

await map.addLayer({
  id: 'mvt',
  type: 'mvt',
  data: tiles,
  maxZoom: 0,
  sourceLayer: ['rivers', 'lakes'],
  getLineWidth: 2.8,
  getLineColor: '#67d1e2',
  getFillColor: '#499bbf',
});
