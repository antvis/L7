# China AQI heatmap

Hourly AQI from 314 cities shown as a heatmap on a 2D AMap basemap.

Category: Data
Run online: https://l7.antv.vision/examples/scene-china-aqi-glow/

```js
import { Map } from '@antv/l7';

// Hourly AQI from the China National Environmental Monitoring Network
// (中国环境监测总站 national real-time platform), mirrored by quotsoft.net.
// The snapshot covers 314 cities at 2026-12-14 23:00 Beijing time.
// AQI scale: 0-50 excellent, 51-100 good, 101-150 light pollution,
// 151-200 moderate, 201-300 heavy, 300+ severe.

const data = await fetch('https://mdn.alipayobjects.com/afts/file/348KQKsKuXgAAAAAQrAAAAgAetugAQFr').then((response) => response.json());

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      viewMode: '2D',
      center: [104, 35],
      zoom: 3.7,
      showOversea: true,
      mapStyle: 'amap://styles/darkblue',
    }),
});

await map.addLayer({
  id: 'aqi-heatmap',
  type: 'heatmap',
  data,
  weight: ({ properties }) => Math.max(0, properties.aqi),
  radius: 26,
  // Leave headroom for nearby cities whose heat kernels overlap.
  intensity: 0.0055,
  colorRamp: ['#2866d900', '#3186e563', '#26c6c5a6', '#f7d675d1', '#ff9a62e6', '#fc6b62f2'],
});
```
