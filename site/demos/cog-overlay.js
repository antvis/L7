import { Map } from '@antv/l7';
import '@antv/l7/loaders/cog';

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [6.85, 45.85],
      zoom: 10.65,
      viewMode: '2D',
      zooms: [7, 20],
      showOversea: true,
      mapStyle: 'amap://styles/normal',
    });
    map.setLimitBounds(new window.AMap.Bounds([-5, 36], [23, 54]));
    return map;
  },
});

await map.addLayer({
  id: 'cog',
  type: 'cog',
  data: 'https://mdn.alipayobjects.com/afts/file/6mT-SaNkjVcAAAAAT3AAAAgAetugAQFr',
  maxSize: 256,
  opacity: 0.84,
});
