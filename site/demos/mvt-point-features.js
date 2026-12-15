import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [6, 24],
      zoom: 0.8,
      renderWorldCopies: false,
      maxBounds: [[-83, -53], [32, 69]],
      minZoom: 1.5,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

// This small Natural Earth tileset contains the z=0 world tile.
const tiles = 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/world.pbf' + '#{z}/{x}/{y}';

await map.addLayer({
  id: 'mvt',
  type: 'mvt',
  data: tiles,
  maxTileZoom: 0,

  sourceLayer: 'cities',
  pointRadius: 4,
  pointFill: '#e2a5ee',
});
