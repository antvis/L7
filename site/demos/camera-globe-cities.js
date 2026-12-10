import { Map } from '@antv/l7';

// Adapted from deck.gl GlobeView example: https://deck.gl/docs/api-reference/core/globe-view

const map = new Map({
  container: 'map',
  map: { type: 'globe', center: [10, 30], zoom: -0.05 },
});

await map.addLayer({
  id: 'world',
  type: 'raster-tile',
  data: '/example-data/world-tile.png' + '#{z}/{x}/{y}',
  maxZoom: 0,
});

await map.addLayer({
  id: 'cities',
  type: 'mvt',
  data: '/example-data/world.pbf' + '#{z}/{x}/{y}',
  maxZoom: 0,
  sourceLayer: 'cities',
  getPointRadius: 3,
  getPointColor: '#ffd186',
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: ['zoom-in', 'zoom-out', 'reset-view', {
    id: 'projection',
    label: 'Switch projection',
    icon: '⇄',
    onClick: ({ map }) => map.setProjection(map.getProjection() === 'globe' ? 'mercator' : 'globe'),
  }],
});
