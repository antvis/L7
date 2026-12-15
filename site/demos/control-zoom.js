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

await map.addLayer({
  id: 'point',
  type: 'point',
  data: 'https://mdn.alipayobjects.com/afts/file/5HHhSb9glyoAAAAAZ0AAAAgAetugAQFr',
  radius: 3,
  fill: '#82e6d2',
});

await map.addComponent({
  id: 'control',
  type: 'control',
  offsetX: -14,
  offsetY: 14,
});
