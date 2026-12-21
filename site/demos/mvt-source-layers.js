import { Map } from '@antv/l7';

// Adapted from MapLibre GL JS Add a vector tile source: https://maplibre.org/maplibre-gl-js/docs/examples/add-a-vector-tile-source/

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-94, 41],
      zoom: 4.4,
      viewMode: '2D',
      zooms: [4, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

// OpenFreeMap MVT tiles built from OpenStreetMap data.
const tiles = 'https://tiles.openfreemap.org/planet/latest/{z}/{x}/{y}.pbf';

await map.addLayer({
  id: 'mvt',
  type: 'mvt',
  data: tiles,
  maxTileZoom: 14,
  sourceLayer: ['waterway', 'water'],
  filter: (properties, sourceLayer) => sourceLayer === 'waterway' || properties.class === 'lake',
  line: { strokeWidth: 1.8, stroke: '#8ee1ff' },
  polygon: { fill: '#3e9fc6' },
});
