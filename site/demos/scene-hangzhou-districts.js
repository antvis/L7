import { Map } from '@antv/l7';

// 独立运行时请先加载高德 JS API，生产环境请切换为自己的 Key 和对应的安全配置。
const { AMap } = window;
const colors = [
  'rgba(133, 116, 198, 0.36)', 'rgba(75, 143, 190, 0.36)',
  'rgba(58, 158, 150, 0.36)', 'rgba(225, 156, 96, 0.38)',
];
const districts = new AMap.DistrictLayer.Province({
  adcode: ['330000'],
  depth: 2,
  zIndex: 12,
  styles: {
    'city-stroke': '#3d5884',
    'county-stroke': '#526c91',
    fill: ({ adcode, adcode_cit }) => adcode_cit === 330100 ? colors[adcode % colors.length] : '',
  },
});

const map = new Map({
  container: 'map',
  map: (container) => {
    const basemap = new AMap.Map(container, {
      center: [119.54, 29.91],
      zoom: 8,
      viewMode: '2D',
      mapStyle: 'amap://styles/whitesmoke',
    });
    basemap.add(districts);
    return basemap;
  },
});
await map.ready;
const bounds = [[118.3, 29.15], [120.75, 30.58]];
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
