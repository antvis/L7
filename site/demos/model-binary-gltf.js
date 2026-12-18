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
      zoom: 12,
      pitch: 49,
      bearing: -24,
      renderWorldCopies: false,
      maxBounds: [[-128, 33], [-116, 43]],
      minZoom: 6,
      maxPitch: 49,
      style: 'https://tiles.openfreemap.org/styles/positron',
    }),
});

await map.addLayer({
  id: 'model',
  type: 'model',
  // Khronos Avocado GLB sample with textures.
  data: 'https://mdn.alipayobjects.com/afts/file/8rplTLobEVoAAAAAQqAAAAgAetugAQFr',
  coordinates: [-122.46, 37.77],
  scale: 46000,
  rotation: [0, 0, 35],
});
