import { Map } from '@antv/l7';

const bounds = [[79, 28], [103, 39]];
const data = await fetch('https://mdn.alipayobjects.com/afts/file/MNgzTbrZhDsAAAAAQ0AAAAgAetugAQFr/original').then((response) => response.json());
const isChinese = document.documentElement.lang === 'zh-CN';
const labels = [
  ['Qinghai Hu', '青海湖', [100.1132, 36.8788]],
  ['Siling Co', '色林错', [88.9446, 31.7489]],
  ['Nam Co', '纳木错', [90.582, 30.7254]],
];

const container = document.getElementById('map');
const map = new Map({
  container,
  map: (container) =>
    new window.AMap.Map(container, {
      center: [91, 33.5],
      viewMode: '2D',
      zooms: [3.5, 20],
      showOversea: true,
      mapStyle: 'amap://styles/whitesmoke',
    }),
});
await map.ready;
map.fitBounds(bounds, { padding: 24 });

await map.addComponent({
  id: 'lake-details', type: 'popup', coordinates: [0, 0], content: '', visible: false, offsetY: -10,
});
await map.addLayer({
  id: 'lakes',
  type: 'polygon',
  data,
  fill: ({ properties }) => properties.rank <= 4 ? '#287b9e' : '#6eb1c9',
  stroke: '#21617c',
  strokeWidth: ({ properties }) => properties.rank <= 4 ? 1.25 : 0.75,
  opacity: 0.88,
  onClick: ({ x, y, properties }) => {
    const coordinates = map.unproject([x / devicePixelRatio, y / devicePixelRatio]);
    if (coordinates) void map.updateComponent('lake-details', {
      coordinates,
      content: (isChinese ? properties.nameZh || properties.name : properties.name || properties.nameZh)
        || (isChinese ? '未命名湖泊' : 'Unnamed lake'),
      visible: true,
    });
  },
});

await map.addLayer({
  id: 'lake-labels',
  type: 'text',
  pickable: false,
  data: {
    type: 'FeatureCollection',
    features: labels.map(([name, nameZh, coordinates]) => ({
      type: 'Feature', properties: { name: isChinese ? nameZh : name }, geometry: { type: 'Point', coordinates },
    })),
  },
  text: { field: 'name' },
  fill: '#ffffff',
  fontSize: 12,
  fontWeight: '600',
  haloColor: '#175678',
});
