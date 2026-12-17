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
  id: 'multi-editor',
  type: 'draw',
  mode: 'select',
  controls: ['select', 'undo', 'redo', 'delete', 'clear'],
  offsetX: 14,
  offsetY: 14,
  distance: { enabled: true, showTotal: true },
  area: { enabled: true },
  data: {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature', id: 'multi-line', properties: { name: '多段线路' },
        geometry: {
          type: 'MultiLineString',
          coordinates: [
            [[120.14, 30.245], [120.146, 30.25], [120.15, 30.254]],
            [[120.145, 30.242], [120.152, 30.246], [120.158, 30.251]],
          ],
        },
      },
      {
        type: 'Feature', id: 'multi-polygon', properties: { name: '多个区域' },
        geometry: {
          type: 'MultiPolygon',
          coordinates: [
            [[[120.141, 30.254], [120.146, 30.258], [120.15, 30.256], [120.146, 30.252], [120.141, 30.254]]],
            [[[120.151, 30.253], [120.156, 30.257], [120.16, 30.254], [120.156, 30.25], [120.151, 30.253]]],
          ],
        },
      },
      {
        type: 'Feature', id: 'multi-point', properties: { name: '多个定位点' },
        geometry: {
          type: 'MultiPoint',
          coordinates: [[120.142, 30.247], [120.155, 30.247], [120.16, 30.249]],
        },
      },
    ],
  },
  helper: { edit: '选择 Multi 图形后，可整体拖拽或编辑任意 part 的节点' },
});
