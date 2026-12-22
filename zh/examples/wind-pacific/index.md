# 太平洋风速色阶

实时风速改变粒子颜色和宽度，覆盖整个太平洋盆地。

分类: 图层
在线运行: https://l7.antv.vision/zh/examples/wind-pacific/

```js
import { Map } from '@antv/l7';

// Adapted from Mapbox WebGL Wind: https://github.com/mapbox/webgl-wind

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-115, 5],
      zoom: 2.6,
      viewMode: '2D',
      zooms: [2.3, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'wind',
  type: 'wind',
  // Open-Meteo snapshot of 10 m winds on a 1° Pacific grid.
  data: 'https://mdn.alipayobjects.com/afts/file/1g7TTJPf7ZcAAAAAgBAAAAgAetugAQFr',
  stroke: {
    field: 'speed',
    scale: {
      type: 'threshold',
      domain: [8, 15, 22],
      range: ['#62c3c0', '#ace3a8', '#f4cf85', '#ff8b74'],
    },
  },
  strokeWidth: { field: 'speed', scale: { type: 'linear', range: [0.8, 2.6] } },
  particleCount: 1400,
  trailLengthPixels: 18,
  speedFactor: 21_000,
});
```
