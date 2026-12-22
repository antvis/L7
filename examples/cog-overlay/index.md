# COG shaded relief overlay

Overlay a translucent COG of shaded relief on a standalone map.

Category: Layers
Run online: https://l7.antv.vision/examples/cog-overlay/

```js
import { Map } from '@antv/l7';
import '@antv/l7/loaders/cog';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [6.85, 45.85],
      zoom: 10.65,
      viewMode: '2D',
      zooms: [7, 20],
      showOversea: true,
      mapStyle: 'amap://styles/normal',
    }),
});

await map.addLayer({
  id: 'cog',
  type: 'cog',
  // Alpine hillshade packaged as a georeferenced RGB COG.
  data: 'https://mdn.alipayobjects.com/afts/file/6mT-SaNkjVcAAAAAT3AAAAgAetugAQFr',
  maxSize: 256,
  opacity: 0.84,
});
```
