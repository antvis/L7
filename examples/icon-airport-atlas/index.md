# Airport sprite atlas

Choose a marker from a single sprite atlas using airport rank.

Category: Layers
Run online: https://l7.antv.vision/examples/icon-airport-atlas/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [12, 49],
      zoom: 5.35,
      viewMode: '2D',
      zooms: [3, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'icon',
  type: 'icon',
  // OurAirports point data with airport names, codes, and categories.
  data: 'https://mdn.alipayobjects.com/afts/file/Bf0PTbEDb7EAAAAAgBAAAAgAetugAQFr',
  // Sprite atlas containing transport marker icons.
  iconUrl: 'https://mdn.alipayobjects.com/afts/file/8BLrS5L-BucAAAAAKbAAAAgAetugAQFr',
  iconMapping: {
    'Major airport': { x: 0, y: 0, width: 64, height: 64 },
    'Regional airport': { x: 64, y: 0, width: 64, height: 64 },
  },
  iconKey: ({ properties }) => properties.kind === 'Major airport' ? 'Major airport' : 'Regional airport',
  height: ({ properties }) => (properties.kind === 'Major airport' ? 20 : 10),
  tint: ({ properties }) => (properties.kind === 'Major airport' ? '#ffd293' : '#9bdbc8'),
  rotation: ({ properties }) => (properties.kind === 'Major airport' ? 30 : 0),
});
```
