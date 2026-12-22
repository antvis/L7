# Reopen a closed popup

Close the popup and use a map button to restore it at the same point.

Category: Components
Run online: https://l7.antv.vision/examples/popup-close-reopen/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-8, 41],
      zoom: 5.5,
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
  id: 'harbor',
  type: 'popup',
  coordinates: [-9.14, 38.72],
  content: 'Lisbon · Tagus estuary',
  offsetY: -13,
  closeButton: true,
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'reopen',
      label: 'Reopen Lisbon popup',
      icon: 'Lisbon',
      onClick: ({ map }) => map.updateComponent('harbor', { visible: true }),
    },
  ],
});
```
