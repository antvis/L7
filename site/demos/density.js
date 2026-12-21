import { Map, tdtStyle } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// 生产环境请切换为自己的 Key。
const token = 'b72aa81ac2b3cae941d1eb213499e15e';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [0, 0],
      zoom: 1,
      renderWorldCopies: false,
      style: tdtStyle(token, 'terrain'),
    }),
});
await map.ready;
map.fitBounds(
  [
    [96, 19],
    [129, 44],
  ],
  { padding: 20 },
);

await map.addLayer({
  id: 'density',
  type: 'heatmap',
  // GeoNames city locations with names, population counts, and capital flags.
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  weight: {
    field: 'population',
    scale: { type: 'sqrt', domain: [0, 20_000_000], range: [1, 10], clamp: true },
  },
  radiusPixels: 32,
  intensity: 0.05,
  colorRamp: ['#34599500', '#3a7eae', '#57c79f', '#ffe285', '#f68358'],
});
