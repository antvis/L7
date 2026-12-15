import { Map } from '@antv/l7';
import '@antv/l7/loaders/point-cloud';

// Adapted from deck.gl Point cloud: https://deck.gl/docs/api-reference/layers/point-cloud-layer

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [6.85, 45.83],
      zoom: 9.7,
      viewMode: '3D',
      pitch: 52,
      rotation: -22,
      maxPitch: 52,
      zooms: [7, 20],
      showOversea: true,
      mapStyle: 'amap://styles/normal',
    });
    map.setLimitBounds(new window.AMap.Bounds([-5, 36], [23, 54]));
    return map;
  },
});

await map.addLayer({
  id: 'point-cloud',
  type: 'point-cloud',
  data: 'https://mdn.alipayobjects.com/afts/file/jdYHRrJadRIAAAAARTAAAAgAetugAQFr',
  coordinates: [6.85547, 45.82826],
  pointDiameter: 3,
});
