import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [-87, 46],
      zoom: 5.1,
      viewMode: '2D',
      zooms: [3.5, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    });
    map.setLimitBounds(new window.AMap.Bounds([-114, 27], [-54, 65]));
    return map;
  },
});

await map.addLayer({
  id: 'point',
  type: 'point',
  data: 'https://mdn.alipayobjects.com/afts/file/5HHhSb9glyoAAAAAZ0AAAAgAetugAQFr',
  radius: 6,
  fill: '#ffc981',
});

await map.addLayer({
  id: 'mask',
  type: 'mask',
  data: 'https://mdn.alipayobjects.com/afts/file/xIEoQJfoxOsAAAAAgNAAAAgAetugAQFr',
  targetLayerIds: ['point'],
  clipMode: 'outside',
});
