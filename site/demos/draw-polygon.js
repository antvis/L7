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
  id: 'polygon-editor',
  type: 'draw',
  mode: 'polygon',
  controls: ['select', 'polygon', 'undo', 'redo', 'delete', 'clear'],
  offsetX: 14,
  offsetY: 14,
  area: { enabled: true },
  modeOptions: {
    polygon: {
      minPoints: 3,
      validate: (feature, { phase }) => phase !== 'finish'
        || (feature.geometry.type === 'Polygon' && feature.geometry.coordinates[0].length >= 4),
    },
  },
});
