import { Map } from '@antv/l7';

// Adapted from MapLibre GL JS Add a COG raster source: https://maplibre.org/maplibre-gl-js/docs/examples/add-a-cog-raster-source/

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [6.85, 45.85], zoom: 9.65, wrapLongitude: false },
});

await map.addLayer({
  id: 'cog',
  type: 'cog',
  data: '/example-data/alps-relief.tif',
  maxSize: 256,
});
