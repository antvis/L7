# Programmatic drawing and advanced control

Hide the toolbar, draw and export GeoJSON through the API, with snapping, a drawable bounds fence, circle steps, and feature limits.

Category: Components
Run online: https://l7.antv.vision/examples/draw-programmatic/

```js
import { Map } from '@antv/l7';

// Load the AMap JS API before running this example standalone.
const map = new Map({
  container: 'map',
  map: (container) => new window.AMap.Map(container, {
    center: [120.148, 30.249], zoom: 14, viewMode: '2D',
    mapStyle: 'amap://styles/whitesmoke',
  }),
});

const boundary = {
  type: 'Feature', id: 'boundary', properties: { name: 'Drawing area' },
  geometry: { type: 'Polygon', coordinates: [[[120.128, 30.236], [120.168, 30.236], [120.168, 30.264], [120.128, 30.264], [120.128, 30.236]]] },
};

await map.addLayer({
  id: 'boundary-layer', type: 'polygon', data: { type: 'FeatureCollection', features: [boundary] },
  fill: () => '#1677ff0a', stroke: () => '#1677ff', strokeWidth: 1.5, strokeDasharray: () => [6, 4],
  pickable: false, visible: true, zIndex: 9_000,
});
await map.addLayer({
  id: 'boundary-label', type: 'text',
  data: {
    type: 'FeatureCollection',
    features: [{ type: 'Feature', geometry: { type: 'Point', coordinates: [120.148, 30.2405] }, properties: { text: 'Drawing area' } }],
  },
  text: ({ properties }) => String(properties.text), fontSize: 12, fill: '#1677ff',
  haloColor: '#ffffff', collision: false, pickable: false, visible: true, zIndex: 9_001,
});

const data = await fetch('/example-data/draw-heart-arrow.geojson').then((response) => response.json());
const draw = await map.addComponent({
  id: 'programmatic-example',
  type: 'draw',
  data,
  styles: { normalColor: '#be185d', normalFill: '#fb71858c', lineWidth: 3, pointRadius: 4 },
  buttons: [],
  maxCount: 5,
  snapping: {
    toCoordinate: true, toLine: true, toMidpoint: true, showGuides: true,
    coordinateTolerance: 14, lineTolerance: 12,
  },
  constraints: { containWithin: boundary.geometry, allowSelfIntersection: false },
  hints: {
    draw: 'Click inside the area.',
    drawContinue: 'Click to add a vertex.',
    drawFinish: 'Double-click or Enter to finish. Esc to cancel.',
  },
});

const panel = document.createElement('div');
panel.style.cssText = 'position:absolute;left:14px;top:14px;z-index:1002;max-width:calc(100% - 28px);box-sizing:border-box;padding:12px;background:#fff;border-radius:8px;font:12px system-ui;box-shadow:0 2px 12px #0002';
const output = document.createElement('pre');
output.textContent = 'Add a shape or draw on the map.';
output.style.cssText = 'margin:8px 0 0;white-space:pre-wrap;max-width:280px;max-height:160px;overflow:auto;font:11px/1.5 ui-monospace,monospace';
const [addLine, addCircle, undo, clear] = ['Add line', 'Add circle', 'Undo', 'Clear'].map((text) => {
  const button = document.createElement('button');
  button.textContent = text;
  return button;
});
panel.append(addLine, addCircle, undo, clear, output);
map.getContainer().append(panel);
panel.addEventListener('pointerdown', (event) => event.stopPropagation());

function render() {
  output.textContent = JSON.stringify(draw.getAll({ bbox: true }), null, 2);
}

addLine.addEventListener('click', () => {
  draw.setMode('line', { continueDrawing: true });
  draw.appendCoordinates([[120.14, 30.245], [120.148, 30.253], [120.157, 30.248]]);
  const feature = draw.finishDrawing();
  if (feature) draw.setFeatureProperty(feature.id, 'name', 'Sample line');
});
addCircle.addEventListener('click', () => {
  draw.setMode('circle', { steps: 12 });
  draw.appendCoordinates([[120.148, 30.249], [120.156, 30.249]]);
  draw.finishDrawing();
});
undo.addEventListener('click', () => draw.undo());
clear.addEventListener('click', () => draw.deleteAll());
draw.on('change', render);
draw.on('error', ({ error }) => { output.textContent = error?.message ?? 'Drawing failed.'; });
```
