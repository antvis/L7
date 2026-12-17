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
  id: 'shape-editor',
  type: 'draw',
  mode: 'rectangle',
  controls: ['select', 'rectangle', 'circle', 'delete', 'clear'],
  offsetX: 14,
  offsetY: 14,
  area: { enabled: true },
  modeOptions: {
    rectangle: { interaction: 'click-move-or-drag' },
    circle: { interaction: 'click-move-or-drag', steps: 64 },
  },
});
