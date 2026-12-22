# Vertical control groups

Put zoom and reset actions into two button groups on the map’s side.

Category: Components
Run online: https://l7.antv.vision/examples/control-vertical-groups/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-98, 39],
      zoom: 3.85,
      viewMode: '2D',
      zooms: [2.8, 20],
      showOversea: true,
      mapStyle: 'amap://styles/whitesmoke',
    }),
});

await map.addLayer({
  id: 'lakes',
  type: 'polygon',
  // HydroLAKES polygons for the 3,000 largest lakes, with area in km².
  data: 'https://mdn.alipayobjects.com/afts/file/xIEoQJfoxOsAAAAAgNAAAAgAetugAQFr',
  fill: '#66b0c8',
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'right-top',
  offsetX: -14,
  offsetY: 14,
  buttons: [['zoom-in', 'zoom-out'], ['reset-view']],
});
```
