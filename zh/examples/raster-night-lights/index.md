# 2024 全球夜光 GeoTIFF

把 2024 年夜光影像转成带地理参考的 GeoTIFF，用 COG 图层叠加在暗色底图上，城市灯光一目了然。

分类: 数据
在线运行: https://l7.antv.vision/zh/examples/raster-night-lights/

```js
import { Map } from '@antv/l7';
import '@antv/l7/loaders/cog';

// 2024 global NPP-VIIRS-like nighttime lights (Harvard Dataverse, CC0),
// converted from the hosted PNG into a tiled COG using the red band as luminance.
// The COG layer applies a warm glow ramp against the dark basemap.

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [105, 30],
      zoom: 3,
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'night-lights',
  type: 'cog',
  // 2024 global VIIRS-like night lights COG with relative brightness values.
  data: 'https://mdn.alipayobjects.com/afts/file/TeNcRIMn6dMAAAAAYIAAAAgAetugAQFr/original',
  blockSize: 256 * 1024,
  analysis: {
    operation: 'band',
    bands: [0],
    domain: [0, 255],
    colorRamp: ['#020617', '#0b2545', '#e8a020', '#fff3c4'],
  },
  opacity: 0.92,
});
```
