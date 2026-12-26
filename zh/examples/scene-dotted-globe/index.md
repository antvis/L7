# 点阵地球

将 Natural Earth 陆地轮廓绘成浅蓝色点阵贴图。拖动地球，观察点阵如何随球面转动。

分类: 场景地图
在线运行: https://l7.antv.vision/zh/examples/scene-dotted-globe/

```js
import { Map } from '@antv/l7';

const response = await fetch('/world-land.geojson');
if (!response.ok) throw new Error(`Could not load land polygons: ${response.status}`);
const { features } = await response.json();

const texture = document.createElement('canvas');
texture.width = 4096;
texture.height = 2048;
const { width, height } = texture;
const ctx = texture.getContext('2d');
ctx.fillStyle = '#ffffff';
ctx.fillRect(0, 0, width, height);

// Draw in longitude/latitude, with north at the top of the texture.
ctx.setTransform(width / 360, 0, 0, -height / 180, width / 2, height / 2);
const land = new Path2D();
const rings = features.flatMap(({ geometry }) =>
  geometry.type === 'Polygon' ? geometry.coordinates : geometry.coordinates.flat(),
);
for (const [first, ...rest] of rings) {
  land.moveTo(...first);
  for (const coordinate of rest) land.lineTo(...coordinate);
  land.closePath();
}
ctx.clip(land, 'evenodd');

ctx.fillStyle = '#b0c5dc';
const rows = 150;
const latStep = 180 / rows;
const dotRadius = 0.31;
ctx.beginPath();
for (let row = 0; row < rows; row++) {
  const lat = 90 - (row + 0.5) * latStep;
  // Fewer dots per row toward the poles keeps spacing roughly even on the sphere.
  const columns = Math.max(1, Math.round(2 * rows * Math.cos(lat * Math.PI / 180)));
  const lngStep = 360 / columns;
  const radiusX = lngStep * dotRadius;
  // On unstaggered rows, draw both halves of the dot at the texture seam.
  for (let column = (row % 2) / 2; column <= columns; column++) {
    const lng = -180 + column * lngStep;
    ctx.moveTo(lng + radiusX, lat);
    ctx.ellipse(lng, lat, radiusX, latStep * dotRadius, 0, 0, 2 * Math.PI);
  }
}
ctx.fill();

document.getElementById('map').style.backgroundColor = '#ffffff';
const map = new Map({
  container: 'map',
  map: {
    type: 'globe', center: [20, 14], zoom: -0.08,
    atmosphere: { color: '#a0acc8', thickness: 0.055, opacity: 0.32 },
    lighting: { sun: [-28, 32], ambient: 0.86, softness: 0.85 },
  },
});

await map.addLayer({
  id: 'dotted-land', type: 'bitmap', image: texture.toDataURL(),
  bounds: [-180, -90, 180, 90],
});

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const degreesPerSecond = 6;
  const container = map.getContainer();
  const pointers = new Set();
  container.addEventListener('pointerdown', ({ pointerId }) => pointers.add(pointerId));
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    container.addEventListener(event, ({ pointerId }) => pointers.delete(pointerId));
  }

  let lastFrame;
  function rotate(now) {
    const elapsed = Math.min(now - (lastFrame ?? now), 50);
    lastFrame = now;
    if (pointers.size === 0 && elapsed > 0) {
      const { longitude } = map.getCamera();
      map.setCamera({ longitude: (longitude + degreesPerSecond * elapsed / 1000) % 360 });
    }
    requestAnimationFrame(rotate);
  }
  requestAnimationFrame(rotate);
}
```
