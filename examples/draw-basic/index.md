# Interactive drawing and measurement

Draw points, lines, polygons, rectangles, and circles from the toolbar with click or drag creation, vertex limits, and continuous drawing, plus live distance, area, and GeoJSON state.

Category: Components
Run online: https://l7.antv.vision/examples/draw-basic/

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
  id: 'editor',
  type: 'draw',
  offsetX: 14,
  offsetY: 14,
  data,
  styles: { normalColor: '#be185d', normalFill: '#fb71858c', lineWidth: 3, pointRadius: 4 },
  measure: {
    distance: { showSegment: true, showTotal: true, showWhen: ['selected', 'draft'] },
    area: { showWhen: ['selected', 'draft'] },
  },
  hints: {
    draw: 'Click to start.',
    drawContinue: 'Click to add a vertex.',
    drawFinish: 'Double-click or Enter to finish. Esc to cancel.',
  },
  modeOptions: {
    line: { maxPoints: 5 },
    rectangle: { interaction: 'click-or-drag' },
    circle: { interaction: 'click-or-drag' },
  },
});

const style = document.createElement('style');
style.textContent = `
  @media (max-width: 650px) {
    .draw-demo-status { max-height: min(24%, max(42px, calc(50% - 88px))); }
  }
  @media (max-width: 340px) {
    .l7-draw-host .l7-draw-button { min-width: 26px; padding-inline: 4px; }
  }
`;
const status = document.createElement('pre');
status.className = 'draw-demo-status';
status.setAttribute('aria-label', 'Drawing data');
status.style.cssText = 'position:absolute;right:14px;bottom:22px;z-index:1002;width:min(250px,calc(100% - 28px));overflow:auto;box-sizing:border-box;margin:0;padding:12px;border:1px solid #d5dce4;border-radius:8px;background:#fffffff2;color:#344252;font:11px/1.5 ui-monospace,monospace;white-space:pre-wrap;box-shadow:0 4px 16px #1f29371a';
status.addEventListener('pointerdown', (event) => event.stopPropagation());
map.getContainer().append(style, status);

function updateStatus() {
  const data = draw.getAll();
  const counts = data.features.reduce((result, feature) => {
    const type = feature.properties?.drawType ?? feature.geometry.type;
    return { ...result, [type]: (result[type] ?? 0) + 1 };
  }, {});
  status.textContent = JSON.stringify({ mode: draw.getMode(), count: data.features.length, types: counts }, null, 2);
}

draw.on('change', updateStatus);
draw.on('modechange', updateStatus);
draw.on('select', updateStatus);
draw.on('deselect', updateStatus);
draw.on('error', ({ error }) => { status.textContent = error?.message ?? 'Drawing failed.'; });
updateStatus();
```
