import { Map } from '@antv/l7';

// Adapted from deck.gl IconLayer: https://deck.gl/docs/api-reference/layers/icon-layer

const data = await fetch('https://mdn.alipayobjects.com/afts/file/Bf0PTbEDb7EAAAAAgBAAAAgAetugAQFr').then((response) => response.json());

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [14, 48],
      zoom: 4.05,
      viewMode: '2D',
      zooms: [3, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    });
    map.setLimitBounds(new window.AMap.Bounds([-28, 27], [42, 72]));
    return map;
  },
});

await map.addLayer({
  id: 'icon',
  type: 'icon',
  data: {
    ...data,
    features: data.features.filter(({ properties }) => properties.kind === 'Major airport'),
  },
  iconUrl: 'https://mdn.alipayobjects.com/afts/file/851KRKe-GSkAAAAAGWAAAAgAetugAQFr',
  height: 19,
  tint: '#a8f6e7',
});
