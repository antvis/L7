# Editing existing shapes

Import MultiPoint, MultiLineString, and MultiPolygon, drag features and vertices, insert or delete vertices, with Shift multi-select, box selection, undo, redo, and shortcuts.

Category: Components
Run online: https://l7.antv.vision/examples/draw-editing/

```js
import { Map } from '@antv/l7';

// Load the AMap JS API before running this example standalone.
const map = new Map({
  container: 'map',
  map: (container) => new window.AMap.Map(container, {
    center: [120.148, 30.249],
    zoom: container.clientWidth < 340 || container.clientHeight < 360 ? 14 : 14.7,
    viewMode: '2D',
    mapStyle: 'amap://styles/whitesmoke',
  }),
});

const data = await fetch('/example-data/draw-heart-arrow.geojson').then((response) => response.json());
const draw = await map.addComponent({
  id: 'editing-example',
  type: 'draw',
  mode: 'edit',
  buttons: ['edit', 'select', 'undo', 'redo', 'delete', 'clear', {
    id: 'export', label: 'Export GeoJSON', icon: '⇩',
    onClick: () => { output.textContent = JSON.stringify(draw.getAll(), null, 2); },
  }],
  offsetX: 14,
  offsetY: 14,
  iconColor: '#64748b',
  activeIconColor: '#ff5500',
  history: 50,
  hints: { edit: 'Drag to move. Drag a midpoint to insert a vertex. Right-click a vertex to delete.' },
  data,
  styles: { normalColor: '#be185d', normalFill: '#fb71858c', lineWidth: 3, pointRadius: 4 },
});

const output = document.createElement('pre');
output.setAttribute('aria-label', 'Selected features');
output.textContent = 'No selection';
output.style.cssText = 'position:absolute;right:14px;bottom:22px;z-index:1002;width:min(250px,calc(100% - 28px));box-sizing:border-box;margin:0;max-height:150px;overflow:auto;padding:12px;border:1px solid #d5dce4;border-radius:8px;background:#fffffff2;color:#344252;font:11px/1.5 ui-monospace,monospace;white-space:pre-wrap;box-shadow:0 4px 16px #1f29371a';
output.addEventListener('pointerdown', (event) => event.stopPropagation());
map.getContainer().append(output);

draw.on('selectionchange', ({ features }) => {
  output.textContent = features?.length ? `Selected: ${draw.getSelectedIds().join(', ')}` : 'No selection';
});
```
