import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [-73.98, 40.73], zoom: 10.8 },
});

// Show © OpenStreetMap contributors and HOT / OSM France attribution when using these tiles.
// https://www.openstreetmap.org/copyright
await map.addLayer({
  id: 'basemap',
  type: 'raster-tile',
  data: 'https://a.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png',
  maxZoom: 19,
});

await map.addComponent({
  id: 'navigation',
  type: 'control',
  position: 'bottom-right',
  offsetX: -16,
  offsetY: -30,
  buttons: ['zoom-in', 'zoom-out', 'reset-view'],
});

await map.addComponent({
  id: 'scale',
  type: 'scale',
  position: 'bottom-left',
  offsetX: 16,
  offsetY: -16,
});
