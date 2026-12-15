import { Map, tableFromGeoJSON } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [14, 48],
      zoom: 4.05,
      viewMode: '2D',
      zooms: [3, 20],
      showOversea: true,
      mapStyle: 'amap://styles/normal',
    });
    map.setLimitBounds(new window.AMap.Bounds([-28, 27], [42, 72]));
    return map;
  },
});

const data = await fetch('https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr').then((response) => response.json());

await map.addLayer({
  id: 'cities',
  type: 'point',
  data: tableFromGeoJSON(data),
  radius: ({ properties }) => (properties.capital ? 7 : 4),
  fill: '#97d9ef',
});
