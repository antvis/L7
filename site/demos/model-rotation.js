import { Map } from '@antv/l7';

// Khronos glTF Sample Assets, Avocado: https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/Avocado

const map = new Map({
  container: 'map',
  map: {
    type: 'none',
    center: [-122.46, 37.77],
    zoom: 12.5,
    pitch: 50,
    bearing: -26,
    wrapLongitude: false,
  },
});

await map.addLayer({
  id: 'model',
  type: 'model',
  data: '/example-data/avocado.glb',
  coordinates: [-122.46, 37.77],
  scale: 60000,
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
