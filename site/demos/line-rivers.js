import { Map } from '@antv/l7';

const bounds = [[73, 18], [135, 54]];
const data = await fetch('https://mdn.alipayobjects.com/afts/file/O31NSq5YmjgAAAAAb1AAAAgAetugAQFr/original').then((response) => response.json());

const isChinese = document.documentElement.lang === 'zh-CN';
const chineseNames = {
  Yangtze: '长江', 'Chang Jiang': '长江', Huang: '黄河', 'Heilong Jiang': '黑龙江',
  Xi: '西江', Lancang: '澜沧江', Yarlung: '雅鲁藏布江',
};

const container = document.getElementById('map');
const map = new Map({
  container,
  map: (container) =>
    new window.AMap.Map(container, {
      center: [104, 36],
      viewMode: '2D',
      zooms: [3, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});
await map.ready;
map.fitBounds(bounds, { padding: 24 });

await map.addComponent({
  id: 'river-details', type: 'popup', coordinates: [0, 0], content: '', visible: false, offsetY: -10,
});
await map.addLayer({
  id: 'rivers',
  type: 'line',
  data,
  stroke: ({ properties }) => properties.rank <= 2 ? '#f4c77b' : properties.rank <= 5 ? '#80dcd3' : '#519b9c',
  strokeWidth: ({ properties }) => properties.rank <= 2 ? 2.8 : properties.rank <= 5 ? 1.8 : 0.9,
  onClick: ({ x, y, properties }) => {
    const coordinates = map.unproject([x / devicePixelRatio, y / devicePixelRatio]);
    if (coordinates) void map.updateComponent('river-details', {
      coordinates,
      content: (isChinese ? chineseNames[properties.name] ?? properties.name : properties.name)
        || (isChinese ? '未命名河流' : 'Unnamed river'),
      visible: true,
    });
  },
});

const labels = [
  ['Yangtze', [114.3, 30.6]],
  ['Huang', [109.9, 38]],
  ['Heilong Jiang', [127.4, 49.8]],
  ['Xi', [110.6, 23.6]],
  ['Yarlung', [91.8, 29.35]],
];
await map.addLayer({
  id: 'river-labels',
  type: 'text',
  pickable: false,
  data: {
    type: 'FeatureCollection',
    features: labels.map(([name, coordinates]) => ({
      type: 'Feature', properties: { name: isChinese ? chineseNames[name] : name }, geometry: { type: 'Point', coordinates },
    })),
  },
  text: { field: 'name' },
  fill: '#effaf6',
  fontSize: 12,
  haloColor: '#172f38',
});
