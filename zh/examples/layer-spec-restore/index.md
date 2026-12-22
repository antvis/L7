# 从 JSON 恢复图层配置

加载包含数据源和比例尺的 JSON 配置，并交给 addLayer。

分类: 数据
在线运行: https://l7.antv.vision/zh/examples/layer-spec-restore/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-151, 62],
      zoom: 4.75,
      viewMode: '2D',
      zooms: [4, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

// Saved L7 layer specification with earthquake color and size mappings.
const spec = await fetch('https://mdn.alipayobjects.com/afts/file/aqYRRq3veGUAAAAAECAAAAgAetugAQFr').then((response) => response.json());
// USGS snapshot of M2.5+ earthquakes with location, depth, and magnitude.
const earthquakes = 'https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr';

await map.addLayer({ ...spec, data: earthquakes });
```
