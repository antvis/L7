# Tianditu terrain basemap

Locate cities relative to mountain ranges with terrain tiles and labels.

Category: Basemaps
Run online: https://l7.antv.vision/examples/tianditu-terrain/

```js
import { Map, tdtStyle } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// 生产环境请切换为自己的 Key。
const token = 'b72aa81ac2b3cae941d1eb213499e15e';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [116.4, 37],
      zoom: 3.5,
      style: tdtStyle(token, 'terrain'),
    }),
});

await map.addLayer({
  id: 'cities',
  type: 'point',
  // GeoNames city locations with names, population counts, and capital flags.
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  radius: 3,
  fill: '#723e56',
});
```
