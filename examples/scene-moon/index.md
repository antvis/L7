# The Moon

Explore 8K geodetic Moon imagery in globe and flat views.

Category: Map scenes
Run online: https://l7.antv.vision/examples/scene-moon/

```js
import { Map } from '@antv/l7';

const bounds = [[-180, -90], [180, 90]];
const views = {
  globe: { type: 'globe', zoom: -0.2 },
  cartesian: { type: 'cartesian', maxBounds: bounds },
};
const cameras = {};
const zh = document.documentElement.lang.startsWith('zh');

// Cartesian is a separate basemap, so each view keeps its own camera.
async function showView(type, focus = false) {
  const map = new Map({
    container: 'map',
    map: { center: [0, 0], ...views[type] },
  });
  await map.ready;
  if (cameras[type]) map.setCamera(cameras[type]);
  else if (type === 'cartesian') map.fitBounds(bounds, { padding: 24 });

  await map.addLayer({
    id: 'moon', type: 'raster-tile',
    // Use a new cache key for tiles cached before CORS was enabled.
    data: 'https://moon-tiles.hust.cc/8k/{z}/{x}/{y}.jpg?v=cors-1',
    tileScheme: 'geodetic',
    maxTileZoom: 5,
  });

  const next = type === 'globe' ? 'cartesian' : 'globe';
  const labels = zh ? { cartesian: '切换到平面视图', globe: '切换到球面视图' }
    : { cartesian: 'Switch to flat view', globe: 'Switch to globe view' };
  await map.addComponent({
    id: 'view-controls', type: 'control', position: 'top-right', offsetX: -14, offsetY: 14,
    buttons: ['zoom-in', 'zoom-out', {
      id: 'projection', label: labels[next], icon: '⇄',
      onClick: ({ event }) => {
        cameras[type] = map.getCamera();
        map.destroy();
        return showView(next, event.detail === 0);
      },
    }],
  });
  if (focus) map.getContainer().querySelector('[data-action="projection"]').focus();
}

await showView('globe');
```
