# Move a toolbar

Switch the toolbar between top and bottom anchors.

Category: Components
Run online: https://l7.antv.vision/examples/control-update-position/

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
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'line',
  type: 'line',
  // Natural Earth river and lake centerlines with names and scale ranks.
  data: 'https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@v5.1.2/geojson/ne_10m_rivers_lake_centerlines.geojson',
  stroke: '#9ad9ee',
  strokeWidth: 2,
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
      id: 'move',
      label: 'Move toolbar',
      icon: 'Move',
      onClick: ({ map }) => {
        const atTop = map.getComponent('tools').options.position === 'top-right';
        return map.updateComponent('tools', {
          position: atTop ? 'bottom-left' : 'top-right',
          offsetX: atTop ? 14 : -14,
          offsetY: atTop ? -14 : 14,
        });
      },
    },
  ],
});
```
