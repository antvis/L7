# 高德浅色底图

用浅色地图样式浏览深圳湾的海岸线、道路与地名。

分类: 底图
在线运行: https://l7.antv.vision/zh/examples/amap-whitesmoke/

```js
import { Map } from '@antv/l7';

// 独立运行时请先加载高德 JS API，生产环境请切换为自己的 Key 和对应的安全配置。
const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [113.9878, 22.5078],
      zoom: 12,
      mapStyle: 'amap://styles/whitesmoke',
    }),
});

await map.addComponent({
  id: 'navigation',
  type: 'control',
  offsetX: -12,
  offsetY: 12,
});
```
