# Add and remove a scale bar

Select a control to look up the scale by ID, then add or remove it.

Category: Components
Run online: https://l7.antv.vision/examples/component-lifecycle/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [16, 46],
      zoom: 4.9,
      viewMode: '2D',
      zooms: [3, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'line',
  type: 'line',
  // Natural Earth river and lake centerlines with names and scale ranks.
  data: 'https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@v5.1.2/geojson/ne_10m_rivers_lake_centerlines.geojson',
  strokeWidth: 1.8,
  stroke: '#e4c98c',
});

await map.addComponent({
  id: 'distance',
  type: 'scale',
  offsetX: 16,
  offsetY: -16,
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'toggle-scale',
      label: 'Toggle scale bar',
      icon: 'Scale',
      async onClick({ map }) {
        if (map.getComponent('distance')) map.removeComponent('distance');
        else await map.addComponent({ id: 'distance', type: 'scale', offsetX: 16, offsetY: -16 });
      },
    },
  ],
});
```
