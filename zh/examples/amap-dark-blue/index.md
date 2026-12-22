# 高德深蓝底图

在杭州西湖一带使用深蓝地图样式。

分类: 底图
在线运行: https://l7.antv.vision/zh/examples/amap-dark-blue/

```js
import { Map } from '@antv/l7';

// 独立运行时请先加载高德 JS API，生产环境请切换为自己的 Key 和对应的安全配置。
const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [120.1478, 30.2455],
      zoom: 12,
      mapStyle: 'amap://styles/darkblue',
    }),
});

await map.addComponent({
  id: 'navigation',
  type: 'control',
  offsetX: -12,
  offsetY: 12,
});
```
