import { Map } from '@antv/l7';

// Adapted from deck.gl TextLayer: https://deck.gl/docs/api-reference/layers/text-layer

const data = await fetch('https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr').then((response) => response.json());

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [113, 30],
      zoom: 3.65,
      viewMode: '2D',
      showOversea: true,
      mapStyle: 'amap://styles/dark',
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
