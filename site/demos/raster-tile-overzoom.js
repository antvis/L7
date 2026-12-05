import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [6, 24], zoom: 0.8, wrapLongitude: false },
});

await map.addLayer({
  id: 'raster-tile',
  type: 'raster-tile',
  data: '/example-data/world-tile.png' + '#{z}/{x}/{y}',
  maxZoom: 0,
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: ['zoom-in', 'zoom-out', 'reset-view'],
});
