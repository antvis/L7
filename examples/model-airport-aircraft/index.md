# Aircraft model at an airport

Anchor a Boeing 747 model scaled in meters at Shanghai Pudong International Airport.

Category: Layers
Run online: https://l7.antv.vision/examples/model-airport-aircraft/

```js
import { Map } from '@antv/l7';
import '@antv/l7/loaders/model';

// Adapted from deck.gl ScenegraphLayer: https://deck.gl/docs/api-reference/mesh-layers/scenegraph-layer. Boeing 747 by manilov.ap, CC BY 4.0.

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [121.81258, 31.14219],
      zoom: 14.6,
      viewMode: '3D',
      pitch: 46,
      rotation: 18,
      maxPitch: 46,
      zooms: [7, 20],
      showOversea: true,
      mapStyle: 'amap://styles/normal',
    }),
});

await map.addLayer({
  id: 'model',
  type: 'model',
  // Boeing 747 GLB model used for aircraft markers.
  data: 'https://mdn.alipayobjects.com/afts/file/_0KlToIkzzIAAAAAgBAAAAgAetugAQFr',
  coordinates: [121.804, 31.1498, 32],
  scale: 32,
  rotation: [0, 0, 30],
});
```
