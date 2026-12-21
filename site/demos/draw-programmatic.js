import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) => new MapLibreMap({
    container, style: 'https://tiles.openfreemap.org/styles/bright',
    center: [120.148, 30.249], zoom: 13, maxPitch: 0,
  }),
});

const boundary = {
  type: 'Feature', id: 'boundary', properties: { name: '可绘制范围' },
  geometry: { type: 'Polygon', coordinates: [[[120.128, 30.236], [120.168, 30.236], [120.168, 30.264], [120.128, 30.264], [120.128, 30.236]]] },
};

await map.addLayer({
  id: 'boundary-layer', type: 'polygon', data: { type: 'FeatureCollection', features: [boundary] },
  fill: () => '#1677ff14', stroke: () => '#1677ff', strokeWidth: 2, pickable: false, visible: true,
}, { zIndex: 9_000 });

const draw = await map.addComponent({
  id: 'programmatic-example',
  type: 'draw',
  controls: false,
  bbox: true,
  maxCount: 5,
  snapping: {
    toCoordinate: true, toLine: true, toMidpoint: true, showGuides: true,
    coordinateTolerance: 14, lineTolerance: 12,
  },
  constraints: { containWithin: boundary, allowSelfIntersection: false },
  helper: { draw: '在蓝色范围内点击地图继续画线（已开启吸附），Esc 取消' },
});

const panel = document.createElement('div');
panel.style.cssText = 'position:absolute;left:14px;top:14px;z-index:1002;padding:12px;background:#fff;border-radius:8px;font:12px system-ui;box-shadow:0 2px 12px #0002';
const output = document.createElement('pre');
output.textContent = '点击按钮自动绘制，或在地图上手动绘制（Esc 取消）';
output.style.cssText = 'margin:8px 0 0;white-space:pre-wrap;max-width:280px;max-height:160px;overflow:auto;font:11px/1.5 ui-monospace,monospace';
const [addLine, addCircle, undo, clear] = ['自动画线', '自动画圆', '撤销', '清空'].map((text) => {
  const button = document.createElement('button');
  button.textContent = text;
  return button;
});
panel.append(addLine, addCircle, undo, clear, output);
map.getContainer().append(panel);
panel.addEventListener('pointerdown', (event) => event.stopPropagation());

function render() {
  output.textContent = JSON.stringify(draw.getAll(), null, 2);
}

addLine.addEventListener('click', () => {
  draw.setMode('line', { continueDrawing: true });
  draw.appendCoordinates([[120.14, 30.245], [120.148, 30.253], [120.157, 30.248]]);
  const feature = draw.finishDrawing();
  if (feature) draw.setFeatureProperty(feature.id, 'name', '示例线路');
});
addCircle.addEventListener('click', () => {
  draw.setMode('circle', { steps: 12 });
  draw.appendCoordinates([[120.148, 30.249], [120.156, 30.249]]);
  draw.finishDrawing();
});
undo.addEventListener('click', () => draw.undo());
clear.addEventListener('click', () => draw.deleteAll());
draw.on('change', render);
draw.on('error', ({ error }) => { output.textContent = `✕ ${error?.message ?? '绘制失败'}`; });
