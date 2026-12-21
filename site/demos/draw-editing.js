import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) => new MapLibreMap({
    container, style: 'https://tiles.openfreemap.org/styles/bright',
    center: [120.148, 30.249], zoom: 14, maxPitch: 0,
  }),
});

const draw = await map.addComponent({
  id: 'editing-example',
  type: 'draw',
  mode: 'select',
  controls: ['select', 'undo', 'redo', 'delete', 'clear', {
    id: 'export', label: '导出 GeoJSON', icon: '⇩',
    onClick: () => { output.textContent = JSON.stringify(draw.getAll(), null, 2); },
  }],
  offsetX: 14,
  offsetY: 14,
  iconColor: '#64748b',
  activeIconColor: '#ff5500',
  edit: { draggable: true, coordinates: { draggable: true, midpoints: true, deletable: true } },
  boxSelect: true,
  history: { maxSize: 50 },
  helper: { edit: '拖拽图形或节点，中点插点、右键删点；Shift 多选或框选，Ctrl+Z 撤销' },
  data: {
    type: 'FeatureCollection',
    features: [
      { type: 'Feature', id: 'multi-line', properties: { name: '多段线路' },
        geometry: { type: 'MultiLineString', coordinates: [
          [[120.14, 30.245], [120.146, 30.25], [120.15, 30.254]],
          [[120.145, 30.242], [120.152, 30.246], [120.158, 30.251]],
        ] } },
      { type: 'Feature', id: 'multi-polygon', properties: { name: '多个区域' },
        geometry: { type: 'MultiPolygon', coordinates: [
          [[[120.141, 30.254], [120.146, 30.258], [120.15, 30.256], [120.146, 30.252], [120.141, 30.254]]],
          [[[120.151, 30.253], [120.156, 30.257], [120.16, 30.254], [120.156, 30.25], [120.151, 30.253]]],
        ] } },
      { type: 'Feature', id: 'multi-point', properties: { name: '多个定位点' },
        geometry: { type: 'MultiPoint', coordinates: [[120.142, 30.247], [120.155, 30.247], [120.16, 30.249]] } },
    ],
  },
});

const output = document.createElement('pre');
output.setAttribute('aria-label', '选中要素');
output.style.cssText = 'position:absolute;right:14px;bottom:14px;z-index:1002;width:250px;box-sizing:border-box;margin:0;max-height:150px;overflow:auto;padding:12px;border:1px solid #d5dce4;border-radius:8px;background:#fffffff2;color:#344252;font:11px/1.5 ui-monospace,monospace;white-space:pre-wrap;box-shadow:0 4px 16px #1f29371a';
output.addEventListener('pointerdown', (event) => event.stopPropagation());
map.getContainer().append(output);

draw.on('selectionchange', ({ features }) => {
  output.textContent = features?.length ? `已选 ${draw.getSelectedIds().join(', ')}` : '未选中图形';
});
