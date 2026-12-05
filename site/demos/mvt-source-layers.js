import { Map } from '@antv/l7';

// Adapted from MapLibre GL JS Add a vector tile source: https://maplibre.org/maplibre-gl-js/docs/examples/add-a-vector-tile-source/

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [-94, 41], zoom: 3.4, wrapLongitude: false },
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

  sourceLayer: ['rivers', 'lakes'],
  getLineWidth: 1.8,
  getLineColor: '#8ee1ff',
  getFillColor: '#3e9fc6',
});
