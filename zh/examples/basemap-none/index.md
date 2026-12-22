# 无底图模式

使用 type: none 在独立墨卡托视图中绘制港口点。

分类: 底图
在线运行: https://l7.antv.vision/zh/examples/basemap-none/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [14, 48], zoom: 3.2, wrapLongitude: false },
});

await map.addLayer({
  id: 'ports',
  type: 'point',
  // NGA World Port Index points with port names, ranks, and types.
  data: 'https://mdn.alipayobjects.com/afts/file/5HHhSb9glyoAAAAAZ0AAAAgAetugAQFr',
  radius: 3.5,
  fill: '#8be1cc',
});
```
