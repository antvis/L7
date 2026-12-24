# Alaska earthquake depth columns

Use column height for focal depth and color for magnitude.

Category: Layers
Run online: https://l7.antv.vision/examples/column-earthquake-depth/

```js
import { Map } from '@antv/l7';

// USGS snapshot of M2.5+ earthquakes with location, depth, and magnitude.
const data = await fetch('https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr').then((response) => response.json());

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-150.5, 62],
      zoom: 5.8,
      viewMode: '3D',
      pitch: 56,
      rotation: -22,
      maxPitch: 56,
      zooms: [5.6, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'column',
  type: 'column',
  data: {
    ...data,
    features: data.features.filter(({ properties }) => properties.magnitude >= 2.5),
  },
  elevation: ({ properties }) => Math.max(0, properties.depth) * 1400,
  radius: 1800,
  fill: { field: 'magnitude', scale: { type: 'linear', range: ['#5e87d7', '#ef8a80'] } },
  stroke: '#e8ecf7ad',
  strokeWidth: 1,
});
```
