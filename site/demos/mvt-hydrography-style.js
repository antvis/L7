import { Map } from '@antv/l7';

// This small Natural Earth tileset contains the z=0 world tile.
const tiles = 'https://mdn.alipayobjects.com/afts/file/Zpk6RIZofNgAAAAAREAAAAgAetugAQFr' + '#{z}/{x}/{y}';

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [19, 43],
      zoom: 4.4,
      viewMode: '2D',
      zooms: [3, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    });
    map.setLimitBounds(new window.AMap.Bounds([-28, 27], [42, 72]));
    return map;
  },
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
