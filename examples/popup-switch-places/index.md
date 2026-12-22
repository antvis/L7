# Move a reusable popup

Use updateComponent to move one popup between Rome and Athens.

Category: Components
Run online: https://l7.antv.vision/examples/popup-switch-places/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [17, 40],
      zoom: 5.3,
      viewMode: '2D',
      zooms: [3, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'cities',
  type: 'point',
  // GeoNames city locations with names, population counts, and capital flags.
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  radius: 5,
  fill: '#86d3bb',
});

await map.addComponent({
  id: 'capital',
  type: 'popup',
  coordinates: [12.5, 41.9],
  content: 'Rome',
  closeButton: false,
  offsetY: -14,
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'rome',
      label: 'Show Rome',
      icon: 'Rome',
      onClick: ({ map }) =>
        map.updateComponent('capital', { coordinates: [12.5, 41.9], content: 'Rome' }),
    },
    {
      id: 'athens',
      label: 'Show Athens',
      icon: 'Athens',
      onClick: ({ map }) =>
        map.updateComponent('capital', { coordinates: [23.73, 37.98], content: 'Athens' }),
    },
  ],
});
```
