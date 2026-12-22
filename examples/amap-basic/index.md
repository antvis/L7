# AMap streets

Explore the streets and landmarks of Shanghai with L7 zoom controls.

Category: Basemaps
Run online: https://l7.antv.vision/examples/amap-basic/

```js
import { Map } from '@antv/l7';

// 独立运行时请先加载高德 JS API，生产环境请切换为自己的 Key 和对应的安全配置。
const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [121.4737, 31.2304],
      zoom: 12,
      mapStyle: 'amap://styles/normal',
    }),
});

await map.addComponent({
  id: 'navigation',
  type: 'control',
  offsetX: -12,
  offsetY: 12,
});
```
