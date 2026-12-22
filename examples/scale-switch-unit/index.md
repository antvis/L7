# Switch scale units

Use updateComponent to switch the scale between metric and imperial.

Category: Components
Run online: https://l7.antv.vision/examples/scale-switch-unit/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-85, 47],
      zoom: 5,
      viewMode: '2D',
      zooms: [3.5, 20],
      showOversea: true,
      mapStyle: 'amap://styles/whitesmoke',
    }),
});

await map.addLayer({
  id: 'polygon',
  type: 'polygon',
  // HydroLAKES polygons for the 3,000 largest lakes, with area in km².
  data: 'https://mdn.alipayobjects.com/afts/file/xIEoQJfoxOsAAAAAgNAAAAgAetugAQFr',
  fill: '#498dbb',
});

await map.addComponent({
  id: 'distance',
  type: 'scale',
  offsetX: 16,
  offsetY: -16,
  maxWidth: 140,
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'metric',
      label: 'Metric scale',
      icon: 'km',
      onClick: ({ map }) => map.updateComponent('distance', { unit: 'metric' }),
    },
    {
      id: 'imperial',
      label: 'Imperial scale',
      icon: 'mi',
      onClick: ({ map }) => map.updateComponent('distance', { unit: 'imperial' }),
    },
  ],
});
```
