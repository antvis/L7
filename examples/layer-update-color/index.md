# Update layer colors

Keep the port data and use updateLayer to change color and radius.

Category: Layers
Run online: https://l7.antv.vision/examples/layer-update-color/

```js
import { Map } from '@antv/l7';

// Adapted from MapLibre GL JS Change layer color with buttons: https://maplibre.org/maplibre-gl-js/docs/examples/change-a-layers-color-with-buttons/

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

// NGA World Port Index points with port names, ranks, and types.
const data = await fetch('https://mdn.alipayobjects.com/afts/file/5HHhSb9glyoAAAAAZ0AAAAgAetugAQFr').then((response) => response.json());

const nearby = {
  ...data,
  features: data.features.filter(
    ({
      geometry: {
        coordinates: [x, y],
      },
    }) => x > -7 && x < 31 && y > 36 && y < 64,
  ),
};

await map.addLayer({
  id: 'ports',
  type: 'point',
  stroke: '#142933',
  strokeWidth: 1,
  data: nearby,
  radius: 4,
  fill: '#8ee8e3',
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'warm',
      label: 'Warm palette',
      icon: 'Amber',
      onClick: ({ map }) => map.updateLayer('ports', { fill: '#ffd185', radius: 6 }),
    },
    {
      id: 'cool',
      label: 'Cool palette',
      icon: 'Aqua',
      onClick: ({ map }) => map.updateLayer('ports', { fill: '#8ee8e3', radius: 4 }),
    },
  ],
});
```
