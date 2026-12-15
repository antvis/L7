import { Map } from '@antv/l7';

const data = await fetch('https://mdn.alipayobjects.com/afts/file/Bf0PTbEDb7EAAAAAgBAAAAgAetugAQFr').then((response) => response.json());
const majorAirports = {
  ...data,
  features: data.features.filter(
    ({ properties }) => properties.code && properties.kind === 'Major airport',
  ),
};

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [-1, 49],
      zoom: 5.6,
      viewMode: '2D',
      zooms: [3, 20],
      showOversea: true,
      mapStyle: 'amap://styles/whitesmoke',
    });
    map.setLimitBounds(new window.AMap.Bounds([-28, 27], [42, 72]));
    return map;
  },
});

await map.addLayer({
  id: 'airports',
  type: 'point',
  data: majorAirports,
  radius: 2.5,
  fill: '#243d53',
});
await map.addLayer({
  id: 'text',
  type: 'text',
  data: majorAirports,
  text: { field: 'code' },
  fontSize: 14,
  fill: '#243d53',
  anchor: [0, 0.5],
  offset: [6, 0],
  haloColor: '#eff5ec',
});
