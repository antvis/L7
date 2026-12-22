# Harbor orientation

Switch between a top-down and tilted view of San Francisco Bay.

Category: Basemaps
Run online: https://l7.antv.vision/examples/camera-orientation/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-122.65, 37.86],
      zoom: 8.3,
      viewMode: '3D',
      pitch: 48,
      rotation: -28,
      maxPitch: 48,
      zooms: [7, 20],
      showOversea: true,
      mapStyle: 'amap://styles/whitesmoke',
    }),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  // NGA World Port Index points with port names, ranks, and types.
  data: 'https://mdn.alipayobjects.com/afts/file/5HHhSb9glyoAAAAAZ0AAAAgAetugAQFr',
  radius: 6,
  fill: '#ffc785',
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'top',
      label: 'Top down',
      icon: '2D',
      onClick: ({ map }) => map.setCamera({ pitch: 0, bearing: 0 }),
    },
    {
      id: 'oblique',
      label: 'Oblique',
      icon: '3D',
      onClick: ({ map }) => map.setCamera({ pitch: 48, bearing: -28 }),
    },
  ],
});
```
