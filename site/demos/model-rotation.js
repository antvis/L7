import { Map } from '@antv/l7';
import '@antv/l7/loaders/model';

// Khronos glTF Sample Assets, Avocado: https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/Avocado

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [-122.46, 37.77],
      zoom: 13.5,
      viewMode: '3D',
      pitch: 50,
      rotation: -26,
      maxPitch: 50,
      zooms: [7, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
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
  scale: 45000,
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'east',
      label: 'Face east',
      icon: 'East',
      onClick: ({ map }) => map.updateLayer('model', { rotation: [0, 0, 90] }),
    },
    {
      id: 'west',
      label: 'Face west',
      icon: 'West',
      onClick: ({ map }) => map.updateLayer('model', { rotation: [0, 0, -90] }),
    },
  ],
});
