# Mont Blanc in 3D with Geovis satellite imagery

Elevation from Mapzen terrain tiles draped with Geovis satellite imagery; switch between 2D and 3D at the current view to explore Mont Blanc’s glaciers, ridges, and valleys. Click the map in 2D view to sample elevation.

Category: Layers
Run online: https://l7.antv.vision/examples/terrain-relief-texture/

```js
import { Map } from '@antv/l7';

const container = document.getElementById('map');
let obliquePitch = 47;

const map = new Map({
  container,
  map: { type: 'none', center: [6.86, 45.84], zoom: 10.3, pitch: obliquePitch, bearing: -36 },
});

const terrain = await map.addLayer({
  id: 'terrain',
  type: 'terrain-tile',
  // Mapzen Terrarium RGB tiles that encode terrain elevation.
  data: 'https://elevation-tiles-prod.s3.amazonaws.com/terrarium/{z}/{x}/{y}.png',
  // Geovis satellite imagery tiles draped over the terrain.
  image: 'https://tiles1.geovisearth.com/base/v1/img/{z}/{x}/{y}?format=webp&tmsIds=w&token=b2a0cfc132cd60b61391b9dd63c15711eadb9b38a9943e3f98160d5710aef788',
  maxTileZoom: 15,
  centerOnTerrain: true,
});

const units = new Intl.NumberFormat('en', { maximumFractionDigits: 0 });
const popup = await map.addComponent({
  id: 'elevation', type: 'popup', coordinates: [0, 0], content: '', visible: false, offsetY: -8,
});
const hint = document.createElement('div');
hint.style.cssText = 'position:absolute;z-index:3;left:12px;bottom:18px;padding:6px 9px;border-radius:5px;background:#14252de8;color:#fff;font:12px system-ui;pointer-events:none';
const updateHint = (topDown) => {
  hint.textContent = topDown
    ? 'Click the map to sample elevation'
    : 'Switch to 2D to sample elevation';
};
updateHint(false);
container.append(hint);

let elevationScale = 1;
let frame = 0;
let is3D = true;
function switchView(next3D) {
  if (next3D === is3D) return;
  if (is3D && frame === 0) obliquePitch = map.getPitch() || obliquePitch;
  is3D = next3D;
  popup.update({ visible: false });
  updateHint(!is3D);
  cancelAnimationFrame(frame);
  const fromPitch = map.getPitch();
  const targetPitch = is3D ? obliquePitch : 0;
  const fromScale = elevationScale;
  const targetScale = is3D ? 1 : 0;
  const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 300;
  const start = performance.now();
  const animate = (now) => {
    const t = duration ? Math.min(1, (now - start) / duration) : 1;
    const progress = t * t * (3 - 2 * t);
    elevationScale = fromScale + (targetScale - fromScale) * progress;
    terrain.setElevationScale(elevationScale);
    map.setPitch(fromPitch + (targetPitch - fromPitch) * progress);
    frame = t < 1 ? requestAnimationFrame(animate) : 0;
  };
  animate(start);
}

await map.addComponent({
  id: 'views',
  type: 'control',
  position: 'top-left',
  offsetX: 12,
  offsetY: 12,
  buttons: [
    { id: 'oblique', label: 'Oblique view', icon: '3D', onClick: () => switchView(true) },
    { id: 'top', label: 'Top-down view', icon: '2D', onClick: () => switchView(false) },
  ],
});

container.addEventListener('click', (event) => {
  if (is3D || frame || event.target !== container) return;
  const { left, top } = container.getBoundingClientRect();
  const coordinates = map.unproject([event.clientX - left, event.clientY - top]);
  if (!coordinates) return;
  const meters = terrain.queryElevation(coordinates);
  const content = meters === null
    ? 'Elevation tile is still loading'
    : `${units.format(meters)} m`;
  popup.update({ coordinates, content, visible: true });
});
```
