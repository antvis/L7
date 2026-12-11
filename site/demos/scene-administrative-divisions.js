import { Map } from '@antv/l7';

// 独立运行时请先加载高德 JS API，生产环境请切换为自己的 Key 和对应的安全配置。
const { AMap } = window;
const colors = ['#bbc9ea', '#abd8d0', '#f3cdab', '#cdc0eb', '#cbdba9', '#f1bec1'];
const provinces = new AMap.DistrictLayer.Country({
  SOC: 'CHN',
  depth: 1,
  zIndex: 12,
  styles: {
    'nation-stroke': '#485875',
    'coastline-stroke': '#637b99',
    'province-stroke': '#697b96',
    fill: ({ adcode_pro }) => colors[Math.floor(adcode_pro / 10000) % colors.length],
  },
});

const map = new Map({
  container: 'map',
  map: (container) => {
    const basemap = new AMap.Map(container, {
      center: [104.2, 32],
      zoom: 3,
      viewMode: '2D',
      mapStyle: 'amap://styles/whitesmoke',
    });
    basemap.add(provinces);
    return basemap;
  },
});
await map.ready;
const bounds = [[73, 3], [135.5, 54]];
const fit = () => map.fitBounds(bounds, { padding: 24 });
fit();

await map.addComponent({
  id: 'navigation',
  type: 'control',
  position: 'top-right',
  offsetX: -12,
  offsetY: 12,
  buttons: [
    'zoom-in',
    'zoom-out',
    { id: 'fit', label: '返回全国视图', icon: '↺', onClick: fit },
  ],
});
