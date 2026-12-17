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
const create = document.createElement('button');
create.textContent = '添加线路';
const undo = document.createElement('button');
undo.textContent = '撤销';
const output = document.createElement('pre');
output.textContent = '点击“添加线路”调用 appendCoordinates 和 finishDrawing';
panel.append(create, undo, output);
map.getContainer().append(panel);
panel.addEventListener('pointerdown', (event) => event.stopPropagation());

create.addEventListener('click', () => {
  draw.setMode('line');
  draw.appendCoordinates([[120.14, 30.245], [120.148, 30.253], [120.157, 30.248]]);
  draw.finishDrawing();
  output.textContent = JSON.stringify(draw.getAll(), null, 2);
});
undo.addEventListener('click', () => {
  draw.undo();
  output.textContent = JSON.stringify(draw.getAll(), null, 2);
});
