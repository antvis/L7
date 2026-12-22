# Flat and extruded footprints

Switch the same building footprints between flat fills and height extrusion.

Category: Layers
Run online: https://l7.antv.vision/examples/polygon-extrusion-toggle/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-74.005, 40.714],
      zoom: 14.15,
      viewMode: '3D',
      pitch: 54,
      rotation: -22,
      maxPitch: 54,
      zooms: [7, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'polygon',
  type: 'polygon',
  // Overture Maps building footprints and heights for Manhattan.
  data: 'https://mdn.alipayobjects.com/afts/file/1cEsQbgo4WIAAAAAgDAAAAgAetugAQFr',
  elevation: { field: 'height' },
  fill: '#d29884',
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'flat',
      label: 'Flat footprints',
      icon: 'Flat',
      onClick: ({ map }) => map.updateLayer('polygon', { extruded: false }),
    },
    {
      id: 'towers',
      label: 'Extrude footprints',
      icon: 'Extrude',
      onClick: ({ map }) => map.updateLayer('polygon', { extruded: true }),
    },
  ],
});
```
