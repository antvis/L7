import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [115, 30],
      zoom: 4.15,
      viewMode: '2D',
      showOversea: true,
      mapStyle: 'amap://styles/whitesmoke',
    }),
});

await map.addLayer({
  id: 'hexagon',
  type: 'hexagon',
  data: 'https://mdn.alipayobjects.com/afts/file/Bf0PTbEDb7EAAAAAgBAAAAgAetugAQFr',
  radiusMeters: 92_000,
  fill: {
    field: 'count',
    scale: {
      type: 'threshold',
      domain: [2, 3, 5],
      range: ['#395784', '#667ac0', '#b594e5', '#ffb2d4'],
    },
  },
});
