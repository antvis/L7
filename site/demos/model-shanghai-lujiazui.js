import { Map } from '@antv/l7';
import '@antv/l7/loaders/model';

// "City- Shanghai-Sandboxie" by Michael Zhang (https://sketchfab.com/beyond.zht),
// licensed under CC-BY-4.0.
// https://sketchfab.com/3d-models/city-shanghai-sandboxie-3eab4438b9b34ceeaa35367429732970
// Georeferenced against Lujiazui landmarks (Oriental Pearl Tower, Shanghai Tower):
// 1 model unit ≈ 1925 m after node transforms; model +Z points south, yaw 21.64°.

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [121.5053, 31.2388],
      zoom: 15.8,
      viewMode: '3D',
      pitch: 62,
      rotation: -35,
      maxPitch: 70,
      zooms: [13, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    });
    map.setLimitBounds(new window.AMap.Bounds([121.2, 31], [121.9, 31.5]));
    return map;
  },
});

await map.addLayer({
  id: 'shanghai-lujiazui',
  type: 'model',
  data: 'https://mdn.alipayobjects.com/afts/file/JHl2RIDpDecAAAAAgEAAAAgAetugAQFr',
  coordinates: [121.53191, 31.22888],
  scale: 1925,
  rotation: [0, 21.64, 0],
});
