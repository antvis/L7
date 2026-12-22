# Fit the Great Lakes

Select Great Lakes to fit the lake system inside the viewport.

Category: Basemaps
Run online: https://l7.antv.vision/examples/camera-fit-bounds/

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
  fill: '#256fa5',
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    'zoom-in',
    'zoom-out',
    {
      id: 'fit-lakes',
      label: 'Fit the Great Lakes',
      icon: 'Great Lakes',
      onClick: ({ map }) =>
        map.fitBounds(
          [
            [-93, 41],
            [-75, 50],
          ],
          { padding: 36 },
        ),
    },
  ],
});
```
