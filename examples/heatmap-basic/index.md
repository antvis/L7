# Global earthquake heatmap

A smooth gradient heatmap weighted by magnitude, draped on the globe to reveal seismic belts.

Category: Layers
Run online: https://l7.antv.vision/examples/heatmap-basic/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: {
    type: 'globe', center: [122, 8], zoom: 1.6,
    atmosphere: { color: '#76b8ff', thickness: 0.08, opacity: 0.85 },
  },
});

await map.addLayer({
  id: 'heatmap-basic',
  type: 'heatmap',
  // USGS snapshot of M2.5+ earthquakes with location, depth, and magnitude.
  data: 'https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr',
  weight: { field: 'magnitude', scale: { type: 'linear', domain: [2.5, 7.4], range: [0.2, 1], clamp: true } },
  radius: 30,
  intensity: 0.12,
  colorRamp: [
    { position: 0, color: '#0b1e5400' },
    { position: 0.12, color: '#1d4e89' },
    { position: 0.3, color: '#2a9d8f' },
    { position: 0.55, color: '#e9c46a' },
    { position: 0.8, color: '#f4a261' },
    { position: 1, color: '#e76f51' },
  ],
});

await map.addLayer({
  id: 'administrative-boundaries',
  type: 'polygon',
  // World country and region boundaries.
  data: 'https://mdn.alipayobjects.com/afts/file/SNcxQr2D4FIAAAAAgDAAAAgAetugAQFr',
  fill: '#00000000',
  stroke: '#15243dcc',
  strokeWidth: 0.8,
});
```
