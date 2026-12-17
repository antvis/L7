import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) => new MapLibreMap({
    container, style: 'https://tiles.openfreemap.org/styles/bright',
    center: [120.148, 30.249], zoom: 14, maxPitch: 0,
  }),
});

await map.addComponent({
  id: 'editing-example',
  type: 'draw',
  mode: 'select',
  controls: ['select', 'delete', 'clear'],
  offsetX: 14,
  offsetY: 14,
  data: {
    type: 'FeatureCollection',
    features: [{
      type: 'Feature', id: 'editable-area', properties: { name: '可编辑区域' },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [120.143, 30.245], [120.153, 30.245], [120.156, 30.253],
          [120.148, 30.257], [120.141, 30.251], [120.143, 30.245],
        ]],
      },
    }],
  },
  edit: { draggable: true, coordinates: { draggable: true, midpoints: true, deletable: true } },
  touchEnabled: true,
  touchBuffer: 25,
  boxSelect: true,
  area: { enabled: true },
  helper: { edit: '拖拽图形或节点；Shift 单击多选，Shift 拖拽框选' },
});
