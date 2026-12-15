import { Map } from '@antv/l7';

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

const config = {
  id: 'airports',
  type: 'point',
  fill: {
    field: 'kind',
    scale: {
      type: 'ordinal',
      domain: ['Major airport', 'Regional airport'],
      range: ['#ffbf69', '#63e7e2'],
    },
  },
  radius: {
    field: 'kind',
    scale: { type: 'ordinal', domain: ['Major airport', 'Regional airport'], range: [7, 3] },
  },
};
const restored = JSON.parse(JSON.stringify(config));

await map.addLayer({ ...restored, data: 'https://mdn.alipayobjects.com/afts/file/Bf0PTbEDb7EAAAAAgBAAAAgAetugAQFr' });
