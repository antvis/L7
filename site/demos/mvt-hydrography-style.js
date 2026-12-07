import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// This small Natural Earth tileset contains the z=0 world tile.
const tiles = '/example-data/world.pbf' + '#{z}/{x}/{y}';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [19, 43],
      zoom: 3.4,
      renderWorldCopies: false,
      maxBounds: [[-28, 27], [42, 72]],
      minZoom: 2,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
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
