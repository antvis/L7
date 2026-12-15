import { Map } from '@antv/l7';

// Adapted from MapLibre GL JS Add a vector tile source: https://maplibre.org/maplibre-gl-js/docs/examples/add-a-vector-tile-source/

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [-94, 41],
      zoom: 4.4,
      viewMode: '2D',
      zooms: [2.8, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    });
    map.setLimitBounds(new window.AMap.Bounds([-166, 7], [-41, 73]));
    return map;
  },
});

// This small Natural Earth tileset contains the z=0 world tile.
const tiles = 'https://mdn.alipayobjects.com/afts/file/Zpk6RIZofNgAAAAAREAAAAgAetugAQFr' + '#{z}/{x}/{y}';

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
