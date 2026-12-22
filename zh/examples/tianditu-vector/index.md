# 天地图矢量底图

加载天地图矢量瓦片与配套注记，叠加 L7 城市散点。

分类: 底图
在线运行: https://l7.antv.vision/zh/examples/tianditu-vector/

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
      style: tdtStyle(token, 'vector'),
    }),
});

await map.addLayer({
  id: 'cities',
  type: 'point',
  // GeoNames city locations with names, population counts, and capital flags.
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  radius: 3,
  fill: '#266f74',
});
```
