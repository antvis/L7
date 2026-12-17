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
  id: 'snapping-example',
  type: 'draw',
  mode: 'line',
  controls: ['select', 'point', 'line', 'polygon', 'clear'],
  offsetX: 14,
  offsetY: 14,
  data: {
    type: 'FeatureCollection',
    features: [{
      type: 'Feature', id: 'snap-target', properties: { name: '吸附目标' },
      geometry: {
        type: 'LineString',
        coordinates: [[120.14, 30.245], [120.147, 30.252], [120.156, 30.248]],
      },
    }],
  },
  snapping: {
    toCoordinate: true,
    toLine: true,
    toMidpoint: true,
    toDegree: { degree: 45, backTracking: false },
    showGuides: true,
    coordinateTolerance: 14,
    lineTolerance: 12,
    filter: (feature) => feature.properties?.snapIgnore !== true,
  },
  styles: { snapColor: '#06b6d4' },
});
