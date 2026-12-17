import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) => new MapLibreMap({
    container, style: 'https://tiles.openfreemap.org/styles/bright',
    center: [120.148, 30.249], zoom: 13, maxPitch: 0,
  }),
});

await map.addComponent({
  id: 'line-editor',
  type: 'draw',
  mode: 'line',
  controls: ['select', 'line', 'undo', 'redo', 'delete', 'clear'],
  offsetX: 14,
  offsetY: 14,
  distance: { enabled: true, showSegment: true, showTotal: true },
  helper: {
    draw: '单击开始画线',
    drawContinue: '继续添加节点',
    drawFinish: '双击或按 Enter 完成',
  },
});
