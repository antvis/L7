import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [8, 50],
      zoom: 5,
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
  id: 'line',
  type: 'line',
  data: 'https://mdn.alipayobjects.com/afts/file/MdqkT4x4lgsAAAAAgFAAAAgAetugAQFr',
  strokeWidth: 2.2,
  stroke: '#91e2db',
});

await map.addComponent({
  id: 'scale',
  type: 'scale',
  position: 'right',
  offsetX: -20,
  maxWidth: 135,
  unit: 'metric',
});
