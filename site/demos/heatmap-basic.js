import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [122, 8], zoom: 2.6,
      viewMode: '2D',
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'heatmap-basic',
  type: 'heatmap',
  data: 'https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr',
  weight: { field: 'magnitude', scale: { type: 'linear', domain: [2.5, 7.4], range: [0.2, 1], clamp: true } },
  radiusPixels: 30,
  intensity: 0.12,
  colorRamp: ['#0b1e5400', '#1d4e89', '#2a9d8f', '#e9c46a', '#f4a261', '#e76f51'],
});
