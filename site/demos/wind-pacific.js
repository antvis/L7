import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Adapted from Mapbox WebGL Wind: https://github.com/mapbox/webgl-wind

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-115, 5],
      zoom: 1.6,
      renderWorldCopies: false,
      maxBounds: [[-165, -65], [-65, 65]],
      minZoom: 1.3,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/fiord',
    }),
});

await map.addLayer({
  id: 'wind',
  type: 'wind',
  // Open-Meteo snapshot of 10 m winds on a 1° Pacific grid.
  data: 'https://mdn.alipayobjects.com/afts/file/1g7TTJPf7ZcAAAAAgBAAAAgAetugAQFr',
  stroke: {
    field: 'speed',
    scale: {
      type: 'threshold',
      domain: [8, 15, 22],
      range: ['#62c3c0', '#ace3a8', '#f4cf85', '#ff8b74'],
    },
  },
  strokeWidth: { field: 'speed', scale: { type: 'linear', range: [0.8, 2.6] } },
  particleCount: 1400,
  trailLengthPixels: 18,
  speedFactor: 21_000,
});
