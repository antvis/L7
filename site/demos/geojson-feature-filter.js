import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [6, 24],
      zoom: 2,
      viewMode: '2D',
      zooms: [2.5, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    });
    map.setLimitBounds(new window.AMap.Bounds([-83, -53], [32, 69]));
    return map;
  },
});

const data = await fetch('https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr').then((response) => response.json());

const largeCities = {
  ...data,
  features: data.features.filter(({ properties }) => properties.population > 5_000_000),
};

await map.addLayer({
  id: 'point',
  type: 'point',
  data: largeCities,
  radius: 6,
  fill: '#ff9c6b',
});
