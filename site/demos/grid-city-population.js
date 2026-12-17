import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [112, 31],
      zoom: 3.7,
      viewMode: '2D',
      mapStyle: 'amap://styles/whitesmoke',
    }),
});

await map.addLayer({
  id: 'grid',
  type: 'grid',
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
