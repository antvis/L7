# European city bookmarks

Switch the camera among Lisbon, Paris and Rome.

Category: Basemaps
Run online: https://l7.antv.vision/examples/camera-bookmarks/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [14, 48],
      zoom: 4.05,
      viewMode: '2D',
      zooms: [3, 20],
      showOversea: true,
      mapStyle: 'amap://styles/normal',
    }),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  // GeoNames city locations with names, population counts, and capital flags.
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  radius: 4,
  fill: '#ffcf82',
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'lisbon',
      label: 'Lisbon',
      icon: 'Lisbon',
      onClick: ({ map }) => map.setCenter([-9.14, 38.72]),
    },
    {
      id: 'paris',
      label: 'Paris',
      icon: 'Paris',
      onClick: ({ map }) => map.setCenter([2.35, 48.86]),
    },
    { id: 'rome', label: 'Rome', icon: 'Rome', onClick: ({ map }) => map.setCenter([12.5, 41.9]) },
  ],
});
```
