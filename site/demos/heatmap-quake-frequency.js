import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Adapted from MapLibre GL JS Heatmap: https://maplibre.org/maplibre-gl-js/docs/examples/create-a-heatmap-layer/

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-151, 62],
      zoom: 3.75,
      renderWorldCopies: false,
      maxBounds: [[-175, 47], [-125, 73]],
      minZoom: 3,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/fiord',
    }),
});

await map.addLayer({
  id: 'heatmap',
  type: 'heatmap',
  // USGS snapshot of M2.5+ earthquakes with location, depth, and magnitude.
  data: 'https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr',
  radiusPixels: 24,
  intensity: 0.08,
  colorRamp: ['#16436400', '#3476ab', '#71d5ce', '#fee891', '#fa826a'],
});
