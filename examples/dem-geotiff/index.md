# Guilin–Yangshuo shaded relief

Read the first band of the Guilin–Yangshuo COG and switch between oblique terrain and overhead shaded relief on one map.

Category: Data
Run online: https://l7.antv.vision/examples/dem-geotiff/

```js
import { Map } from '@antv/l7';
import '@antv/l7/loaders/cog';

// 在线读取桂林–阳朔 Copernicus DEM GLO-30 COG 的第一波段，高程单位为米。
const data = 'https://mdn.alipayobjects.com/dituhuiservice/afts/file/2okqSLN_lr8AAAAAgHAAAAgAetugAQFr';
const bounds = [[110.209861, 24.729861], [110.560139, 25.330139]];
const map = new Map({
  container: 'map',
  map: { type: 'none', center: [110.385, 25.03], zoom: 8, backgroundColor: '#152927' },
});

await map.addLayer({
  id: 'satellite', type: 'raster-tile',
  data: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  opacity: 0.5,
});

// 地形层直接根据网格的坡面光照计算晕渲，俯视和斜视共享同一个网格。
await map.addLayer({
  id: 'terrain', type: 'terrain', data, maxSize: 420,
  elevationScale: 3.5, fill: '#b5c69b',
});

map.fitBounds(bounds, { padding: 40 });
const overview = map.getCamera();
const relief = { ...overview, bearing: -32, pitch: 48 };
map.setCamera(relief);

await map.addComponent({
  id: 'views', type: 'control', position: 'top-left', offsetX: 12, offsetY: 12,
  buttons: [
    { id: 'relief', label: '查看三维地形', icon: '三维地形', onClick: () => map.flyTo({ ...relief, duration: 800 }) },
    { id: 'overview', label: '查看俯视晕渲', icon: '俯视晕渲', onClick: () => map.flyTo({ ...overview, duration: 800 }) },
  ],
});
```
