# 高德街道底图

浏览上海的街道与地标，使用 L7 控件缩放地图。

分类: 底图
在线运行: https://l7.antv.vision/zh/examples/amap-basic/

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
