import { Map } from '@antv/l7';

// Khronos glTF Sample Assets, Avocado: https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/Avocado

const map = new Map({
  container: 'map',
  map: {
    type: 'none',
    center: [-122.46, 37.77],
    zoom: 12,
    pitch: 49,
    bearing: -24,
    wrapLongitude: false,
  },
});

await map.addLayer({
  id: 'model',
  type: 'model',
  data: '/example-data/avocado.glb',
  coordinates: [-122.46, 37.77],
  scale: 65000,
  rotation: [0, 0, 35],
});
