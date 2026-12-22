# Load a binary glTF model

Load the Khronos Avocado sample and anchor the model to geographic coordinates.

Category: Data
Run online: https://l7.antv.vision/examples/model-binary-gltf/

```js
import { Map } from '@antv/l7';
import '@antv/l7/loaders/model';

// Khronos glTF Sample Assets, Avocado: https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/Avocado

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [114.06111, 22.55628],
      zoom: 13,
      viewMode: '3D',
      pitch: 49,
      rotation: -24,
      maxPitch: 49,
      zooms: [7, 20],
      showOversea: true,
      mapStyle: 'amap://styles/whitesmoke',
    }),
});

await map.addLayer({
  id: 'model',
  type: 'model',
  // Khronos Avocado GLB sample with textures.
  data: 'https://mdn.alipayobjects.com/afts/file/8rplTLobEVoAAAAAQqAAAAgAetugAQFr',
  coordinates: [114.06111, 22.55628],
  scale: 46000,
  rotation: [0, 0, 35],
});
```
