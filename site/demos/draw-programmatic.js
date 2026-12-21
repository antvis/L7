import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) => new MapLibreMap({
    container, style: 'https://tiles.openfreemap.org/styles/bright',
    center: [120.148, 30.249], zoom: 13, maxPitch: 0,
  }),
});

const draw = await map.addComponent({ id: 'programmatic-example', type: 'draw', controls: false });
const panel = document.createElement('div');
panel.style.cssText = 'position:absolute;left:14px;top:14px;z-index:1002;padding:12px;background:#fff;border-radius:8px;font:12px system-ui;box-shadow:0 2px 12px #0002';
const output = document.createElement('pre');
output.textContent = '点击按钮用 API 切换模式、追加节点、完成绘制并导出 GeoJSON';
output.style.cssText = 'margin:8px 0 0;white-space:pre-wrap;max-width:280px;font:11px/1.5 ui-monospace,monospace';
const addLine = document.createElement('button');
addLine.textContent = '绘制线路';
const addCircle = document.createElement('button');
addCircle.textContent = '绘制圆';
const undo = document.createElement('button');
undo.textContent = '撤销';
panel.append(addLine, addCircle, undo, output);
map.getContainer().append(panel);
panel.addEventListener('pointerdown', (event) => event.stopPropagation());

function render() {
  output.textContent = JSON.stringify(draw.getAll(), null, 2);
}

addLine.addEventListener('click', () => {
  draw.setMode('line');
  draw.appendCoordinates([[120.14, 30.245], [120.148, 30.253], [120.157, 30.248]]);
  draw.finishDrawing();
  render();
});
addCircle.addEventListener('click', () => {
  draw.setMode('circle');
  draw.appendCoordinates([[120.148, 30.249], [120.156, 30.249]]);
  draw.finishDrawing();
  render();
});
undo.addEventListener('click', () => {
  draw.undo();
  render();
});
