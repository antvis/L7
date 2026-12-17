import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) => new MapLibreMap({
    container,
    style: 'https://tiles.openfreemap.org/styles/bright',
    center: [120.148, 30.249],
    zoom: 13,
    maxPitch: 0,
  }),
});

const draw = await map.addComponent({
  id: 'editor',
  type: 'draw',
  position: 'top-left',
  offsetX: 14,
  offsetY: 14,
  data: {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        id: 'west-lake-route',
        properties: { name: '湖滨路线' },
        geometry: {
          type: 'LineString',
          coordinates: [[120.143, 30.246], [120.15, 30.251], [120.157, 30.254]],
        },
      },
      {
        type: 'Feature',
        id: 'sample-area',
        properties: { name: '示例区域' },
        geometry: {
          type: 'Polygon',
          coordinates: [[
            [120.143, 30.254], [120.149, 30.258], [120.155, 30.256],
            [120.153, 30.25], [120.146, 30.25], [120.143, 30.254],
          ]],
        },
      },
      {
        type: 'Feature',
        id: 'sample-point',
        properties: { name: '示例点' },
        geometry: { type: 'Point', coordinates: [120.16, 30.248] },
      },
    ],
  },
  distance: {
    enabled: true,
    showSegment: true,
    showTotal: true,
  },
  area: {
    enabled: true,
  },
  modeOptions: {
    rectangle: { interaction: 'click-move-or-drag' },
    circle: { interaction: 'click-move-or-drag', steps: 64 },
  },
});

const panel = document.createElement('section');
panel.setAttribute('aria-label', '绘制数据');
panel.style.cssText = [
  'position:absolute', 'right:14px', 'bottom:14px', 'z-index:1002', 'width:260px',
  'box-sizing:border-box', 'padding:14px', 'border:1px solid #d5dce4', 'border-radius:8px',
  'background:#fffffff2', 'color:#344252', 'font:12px/1.6 system-ui,sans-serif',
  'box-shadow:0 4px 16px #1f29371a',
].join(';');
const title = document.createElement('strong');
title.textContent = '地图绘制';
const help = document.createElement('div');
help.textContent = '单击添加节点，双击结束；选中后拖拽图形或节点，中点插点，右键节点删除。';
help.style.margin = '6px 0';
const status = document.createElement('pre');
status.style.cssText = 'margin:8px 0 0;white-space:pre-wrap;font:11px/1.5 ui-monospace,monospace';
panel.append(title, help, status);
map.getContainer().append(panel);
panel.addEventListener('pointerdown', (event) => event.stopPropagation());

function updateStatus() {
  const data = draw.getAll();
  const counts = data.features.reduce((result, feature) => {
    const type = feature.properties?.drawType ?? feature.geometry.type;
    result[type] = (result[type] ?? 0) + 1;
    return result;
  }, {});
  status.textContent = JSON.stringify({ mode: draw.getMode(), count: data.features.length, types: counts }, null, 2);
}

draw.on('change', updateStatus);
draw.on('modechange', updateStatus);
draw.on('select', updateStatus);
draw.on('deselect', updateStatus);
draw.on('error', ({ error }) => {
  status.textContent = error?.message ?? '绘制失败';
});
updateStatus();
