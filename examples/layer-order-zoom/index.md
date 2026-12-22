# Great Lakes layer order and zoom visibility

Use Swap to change whether lakes or states are drawn on top. Switch between zoom 4 and 5 to see lakes appear from zoom 5.

Category: Layers
Run online: https://l7.antv.vision/examples/layer-order-zoom/

```js
import { Map } from '@antv/l7';

// OpenLayers Layer Z-Index: https://openlayers.org/en/latest/examples/layer-z-index.html
// U.S. state boundaries and population density from the Leaflet choropleth sample.
const states = 'https://mdn.alipayobjects.com/afts/file/8R98T7u2TpoAAAAARXAAAAgAetugAQFr';
const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-84.2, 45.3],
      zoom: 6,
      viewMode: '2D',
      zooms: [3.5, 20],
      showOversea: true,
      mapStyle: 'amap://styles/whitesmoke',
    }),
});

await map.addLayer({
  id: 'states', type: 'polygon', data: states, fill: '#e8b66d', opacity: 0.72, zIndex: 1,
});
await map.addLayer({
  // Natural Earth shoreline polygons for the five North American Great Lakes.
  id: 'lakes', type: 'polygon', data: 'https://mdn.alipayobjects.com/afts/file/TdqSTKNXaZgAAAAARnAAAAgAetugAQFr', fill: '#368ca6',
  zIndex: 2, minVisibleZoom: 5,
});

let lakesOnTop = true;
await map.addComponent({
  id: 'tools', type: 'control', position: 'top-right', offsetX: -14, offsetY: 14,
  buttons: [[
    { id: 'zoom-4', label: 'Zoom to level 4', icon: 'Zoom 4', onClick: () => map.setZoom(4) },
    { id: 'zoom-5', label: 'Zoom to level 5', icon: 'Zoom 5', onClick: () => map.setZoom(5) },
  ], [{
    id: 'swap', label: 'Swap lake and state layer order', icon: 'Swap',
    async onClick() {
      lakesOnTop = !lakesOnTop;
      await map.updateLayer('lakes', { zIndex: lakesOnTop ? 2 : 0 });
    },
  }]],
});
```
