import { Map } from '@antv/l7';
import '@antv/l7/loaders/model';
import { Map as MapLibreMap } from 'maplibre-gl';

// Khronos glTF Sample Assets, Avocado: https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/Avocado

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-122.46, 37.77],
      zoom: 12.5,
      pitch: 50,
      bearing: -26,
      renderWorldCopies: false,
      maxBounds: [[-128, 33], [-116, 43]],
      minZoom: 6,
      maxPitch: 50,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

await map.addLayer({
  id: 'model',
  type: 'model',
  // Khronos Avocado GLB sample with textures.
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
