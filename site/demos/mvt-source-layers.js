import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Adapted from MapLibre GL JS Add a vector tile source: https://maplibre.org/maplibre-gl-js/docs/examples/add-a-vector-tile-source/

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-94, 41],
      zoom: 3.4,
      renderWorldCopies: false,
      maxBounds: [[-166, 7], [-41, 73]],
      minZoom: 1.8,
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

  sourceLayer: ['rivers', 'lakes'],
  lineStrokeWidth: 1.8,
  lineStroke: '#8ee1ff',
  polygonFill: '#3e9fc6',
});
