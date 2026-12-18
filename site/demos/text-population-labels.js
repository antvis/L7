import { Map, tdtStyle } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// 生产环境请切换为自己的 Key。
const token = 'b72aa81ac2b3cae941d1eb213499e15e';

// Adapted from deck.gl TextLayer: https://deck.gl/docs/api-reference/layers/text-layer

// GeoNames city locations with names, population counts, and capital flags.
const data = await fetch('https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr').then((response) => response.json());

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [113, 30],
      zoom: 2.65,
      renderWorldCopies: false,
      style: tdtStyle(token, 'image'),
    }),
});

await map.addLayer({
  id: 'text',
  type: 'text',
  data: {
    ...data,
    features: data.features.filter(({ properties }) => properties.population > 3_800_000),
  },
  text: { field: 'name' },
  fontSize: { field: 'population', scale: { type: 'sqrt', range: [12, 22] } },
  fill: '#cceea5',
  haloColor: '#1d322a',
  fontWeight: 'bold',
});
