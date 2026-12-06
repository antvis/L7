import { Map } from '@antv/l7';

// 独立运行时请先加载高德 JS API，生产环境请切换为自己的 Key 和对应的安全配置。
const { AMap } = window;
const districts = new AMap.DistrictLayer.Province({
  adcode: ['330000'],
  depth: 2,
  zIndex: 12,
  styles: {
    'city-stroke': '#7d94a7',
    'county-stroke': '#537687',
    fill: ({ adcode }) => adcode === 330106 ? 'rgba(55, 149, 136, 0.38)' : '',
  },
});

const map = new Map({
  container: 'map',
  map: (container) => {
    const basemap = new AMap.Map(container, {
      center: [120.08, 30.23],
      zoom: 8,
      viewMode: '2D',
      mapStyle: 'amap://styles/whitesmoke',
    });
    basemap.add(districts);
    return basemap;
  },
});
await map.ready;
const bounds = [[119.98, 30.08], [120.19, 30.37]];
map.fitBounds(bounds, { padding: 32 });

await map.addComponent({
  id: 'navigation',
  type: 'control',
  position: 'top-right',
  offsetX: -12,
  offsetY: 12,
  buttons: [
    'zoom-in',
    'zoom-out',
    { id: 'fit', label: '返回区划全景', icon: '↺', onClick: () => map.fitBounds(bounds, { padding: 32 }) },
  ],
});
