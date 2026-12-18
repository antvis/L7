import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Adapted from Mapbox WebGL Wind: https://github.com/mapbox/webgl-wind

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-60, 8],
      zoom: 1.5,
      renderWorldCopies: false,
      maxBounds: [[-105, -65], [-15, 65]],
      minZoom: 1.2,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/fiord',
    }),
});

await map.addLayer({
  id: 'wind',
  type: 'wind',
  // Open-Meteo snapshot of 10 m winds on a 1° Atlantic grid.
  data: 'https://mdn.alipayobjects.com/afts/file/_7S-RqkwjkQAAAAAgBAAAAgAetugAQFr',
  stroke: '#82dded',
  particleCount: 1600,
  trailLengthPixels: 16,
  speedFactor: 20_000,
});
