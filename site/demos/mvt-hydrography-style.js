import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// This small Natural Earth tileset contains the z=0 world tile.
const tiles = 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/world.pbf' + '#{z}/{x}/{y}';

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
  maxTileZoom: 0,
  sourceLayer: ['rivers', 'lakes'],
  lineStrokeWidth: 2.8,
  lineStroke: '#67d1e2',
  polygonFill: '#499bbf',
});
