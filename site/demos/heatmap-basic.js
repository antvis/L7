import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: {
    type: 'globe', center: [122, 8], zoom: 1.6,
    atmosphere: { color: '#76b8ff', thickness: 0.08, opacity: 0.85 },
  },
});

await map.addLayer({
  id: 'heatmap-basic',
  type: 'heatmap',
  // USGS snapshot of M2.5+ earthquakes with location, depth, and magnitude.
  data: 'https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr',
  weight: { field: 'magnitude', scale: { type: 'linear', domain: [2.5, 7.4], range: [0.2, 1], clamp: true } },
  radiusPixels: 30,
  intensity: 0.12,
  colorRamp: ['#0b1e5400', '#1d4e89', '#2a9d8f', '#e9c46a', '#f4a261', '#e76f51'],
});

await map.addLayer({
  id: 'administrative-boundaries',
  type: 'polygon',
  // World country and region boundaries.
  data: 'https://mdn.alipayobjects.com/afts/file/SNcxQr2D4FIAAAAAgDAAAAgAetugAQFr',
  fill: '#00000000',
  stroke: '#15243dcc',
  strokeWidth: 0.8,
});
