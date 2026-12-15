import { Map } from '@antv/l7';
import '@antv/l7/loaders/model';

// Khronos glTF Sample Assets, Avocado: https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/Avocado

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [-122.46, 37.77],
      zoom: 13,
      viewMode: '3D',
      pitch: 49,
      rotation: -24,
      maxPitch: 49,
      zooms: [7, 20],
      showOversea: true,
      mapStyle: 'amap://styles/whitesmoke',
    });
    map.setLimitBounds(new window.AMap.Bounds([-128, 33], [-116, 43]));
    return map;
  },
});

await map.addLayer({
  id: 'model',
  type: 'model',
  data: 'https://mdn.alipayobjects.com/afts/file/8rplTLobEVoAAAAAQqAAAAgAetugAQFr',
  coordinates: [-122.46, 37.77],
  scale: 46000,
  rotation: [0, 0, 35],
});
