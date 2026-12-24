# Earthquake magnitude thresholds

Use two explicit magnitude cutoffs to apply three colors.

Category: Layers
Run online: https://l7.antv.vision/examples/style-threshold-magnitude/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-122, 39],
      zoom: 5.1,
      viewMode: '2D',
      zooms: [4, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  stroke: '#251b2b',
  strokeWidth: 1,
  // USGS snapshot of M2.5+ earthquakes with location, depth, and magnitude.
  data: 'https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr',
  radius: 5,
  fill: {
    field: 'magnitude',
    scale: { type: 'threshold', domain: [2, 4], range: ['#7b93cc', '#ffd37c', '#ff887a'] },
  },
  opacity: 0.73,
});
```
