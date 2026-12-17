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
  id: 'history-example',
  type: 'draw',
  mode: 'point',
  controls: ['select', 'point', 'line', 'polygon', 'undo', 'redo', 'delete', 'clear'],
  offsetX: 14,
  offsetY: 14,
  history: { maxSize: 100 },
  keyboard: true,
  data: {
    type: 'FeatureCollection',
    features: [{
      type: 'Feature', id: 'initial-point', properties: { name: '初始点' },
      geometry: { type: 'Point', coordinates: [120.148, 30.249] },
    }],
  },
});
