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
  id: 'point-editor',
  type: 'draw',
  mode: 'point',
  controls: ['select', 'point', 'delete', 'clear'],
  offsetX: 14,
  offsetY: 14,
  styles: { pointRadius: 7, normalColor: '#1677ff', activeColor: '#ff5500' },
});
