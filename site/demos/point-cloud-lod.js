import { Map } from '@antv/l7';
import '@antv/l7/loaders/point-cloud';

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [6.85, 45.83],
      zoom: 10,
      viewMode: '3D',
      pitch: 51,
      rotation: 12,
      maxPitch: 51,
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
  pointDiameter: 3.8,
  lod: true,
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    { id: 'near', label: 'Near view', icon: 'Near', onClick: ({ map }) => map.setZoom(9.35) },
    { id: 'far', label: 'Far view', icon: 'Far', onClick: ({ map }) => map.setZoom(6.5) },
  ],
});
