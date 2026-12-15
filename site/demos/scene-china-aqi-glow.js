import { Map } from '@antv/l7';

// Hourly AQI from the China National Environmental Monitoring Network
// (中国环境监测总站 national real-time platform), mirrored by quotsoft.net.
// The snapshot covers 314 cities at 2026-12-14 23:00 Beijing time.
// AQI scale: 0-50 excellent, 51-100 good, 101-150 light pollution,
// 151-200 moderate, 201-300 heavy, 300+ severe.

const data = await fetch('https://mdn.alipayobjects.com/afts/file/348KQKsKuXgAAAAAQrAAAAgAetugAQFr').then((response) => response.json());

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [105, 33], zoom: 4.4,
      viewMode: '2D',
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'aqi-heatmap',
  type: 'heatmap',
  data,
  weight: ({ properties }) => Math.max(0, properties.aqi),
  radiusPixels: 34,
  intensity: 0.09,
  colorRamp: ['#1a985000', '#66bd63', '#a6d96a', '#fee08b', '#f46d43', '#d73027', '#a50026'],
});

await map.addLayer({
  id: 'aqi-points',
  type: 'point',
  data,
  getRadius: 2.5,
  getFillColor: {
    field: 'aqi',
    scale: {
      type: 'linear',
      domain: [0, 100, 150, 200, 300],
      range: ['#66bd63', '#a6d96a', '#fee08b', '#f46d43', '#a50026'],
    },
  },
  getStrokeWidth: 0.5,
  getStrokeColor: '#00000059',
});
