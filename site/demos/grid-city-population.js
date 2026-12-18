import { Map, tdtStyle } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// 生产环境请切换为自己的 Key。
const token = 'b72aa81ac2b3cae941d1eb213499e15e';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [112, 31],
      zoom: 2.7,
      renderWorldCopies: false,
      style: tdtStyle(token, 'vector'),
    }),
});

await map.addLayer({
  id: 'grid',
  type: 'grid',
  // GeoNames city locations with names, population counts, and capital flags.
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  cellSizeMeters: 220_000,
  weight: { field: 'population' },
  fill: {
    field: 'weightSum',
    scale: {
      type: 'threshold',
      domain: [2e6, 6e6, 15e6],
      range: ['#426b8c', '#62a3b3', '#f0a67a', '#ffe496'],
    },
  },
});
