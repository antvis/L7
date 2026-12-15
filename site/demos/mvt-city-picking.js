import { Map } from '@antv/l7';

// This small Natural Earth tileset contains the z=0 world tile.
const tiles = 'https://mdn.alipayobjects.com/afts/file/Zpk6RIZofNgAAAAAREAAAAgAetugAQFr' + '#{z}/{x}/{y}';

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [14, 48],
      zoom: 4.05,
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
  sourceLayer: 'cities',
  pointRadius: 6,
  pointFill: '#f6c997',
  onClick: ({ x, y, properties }) => {
    const coordinates = map.unproject([x / devicePixelRatio, y / devicePixelRatio]);
    if (coordinates)
      void map.updateComponent('city', { coordinates, content: properties.name, visible: true });
  },
});

await map.addComponent({
  id: 'city',
  type: 'popup',
  coordinates: [14, 48],
  content: '',
  visible: false,
});
