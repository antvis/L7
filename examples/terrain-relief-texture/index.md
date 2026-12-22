# Mont Blanc in 3D with Geovis satellite imagery

Elevation from Mapzen terrain tiles draped with Geovis satellite imagery; switch between 2D and 3D at the current view to explore Mont Blanc’s glaciers, ridges, and valleys.

Category: Map scenes
Run online: https://l7.antv.vision/examples/terrain-relief-texture/

```js
import { Map } from '@antv/l7';

let obliquePitch = 47;

const map = new Map({
  container: 'map',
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

let elevationScale = 1;
let frame = 0;
let is3D = true;
function switchView(next3D) {
  if (next3D === is3D) return;
  if (is3D && frame === 0) obliquePitch = map.getPitch() || obliquePitch;
  is3D = next3D;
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
```
