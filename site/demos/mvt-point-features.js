import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [6, 24],
      zoom: 2,
      viewMode: '2D',
      zooms: [2.5, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    });
    map.setLimitBounds(new window.AMap.Bounds([-83, -53], [32, 69]));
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

  sourceLayer: 'cities',
  pointRadius: 4,
  pointFill: '#e2a5ee',
});
