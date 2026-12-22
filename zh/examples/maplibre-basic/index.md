# MapLibre 矢量底图

在 OpenFreeMap Liberty 街道地图上叠加 L7 城市点。

分类: 底图
在线运行: https://l7.antv.vision/zh/examples/maplibre-basic/

```js
import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// OpenFreeMap styles: https://openfreemap.org/quick_start/
const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [14, 48],
      zoom: 3.05,
      minZoom: 2,
      maxPitch: 0,
      renderWorldCopies: false,
      style: 'https://tiles.openfreemap.org/styles/liberty',
    }),
});

await map.addLayer({
  id: 'cities',
  type: 'point',
  // GeoNames city locations with names, population counts, and capital flags.
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  radius: 3.4,
  fill: '#a53f43',
});
```
