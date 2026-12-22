# 展馆室内地图

用本地米制坐标绘制室内平面图，并标注展区。

分类: 底图
在线运行: https://l7.antv.vision/zh/examples/floor-plan/

```js
import { Map } from '@antv/l7';

// Exhibition floor plan in local meter coordinates with exhibit names.
const floor = await fetch('https://mdn.alipayobjects.com/afts/file/Ww_LRqERahoAAAAAQGAAAAgAetugAQFr').then((response) => response.json());

const container = document.getElementById('map');
container.style.background = 'radial-gradient(ellipse at center, #243247, #141928)';
const map = new Map({
  container,
  map: {
    type: 'cartesian',
    metersPerUnit: 1,
  },
});
await map.ready;
map.fitBounds(
  [
    [-122, -73],
    [122, 73],
  ],
  { padding: 36 },
);

await map.addLayer({
  id: 'floor',
  type: 'polygon',
  data: floor,
  fill: { field: 'color' },
});

const labels = floor.features
  .filter(({ properties }) => properties.label)
  .map((room) => {
    const ring = room.geometry.coordinates[0].slice(0, -1);
    const center = ring.reduce(
      ([x, y], [a, b]) => [x + a / ring.length, y + b / ring.length],
      [0, 0],
    );
    return { ...room, geometry: { type: 'Point', coordinates: center } };
  });

await map.addLayer({
  id: 'labels',
  type: 'text',
  data: { type: 'FeatureCollection', features: labels },
  text: { field: 'label' },
  fill: '#ffffff',
  haloColor: '#253648',
  fontSize: 13,
});

await map.addComponent({ id: 'scale', type: 'scale', position: 'bottom-left', offsetX: 12, offsetY: -12 });
```
