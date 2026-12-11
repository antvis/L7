import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Adapted from Mapbox WebGL Wind: https://github.com/mapbox/webgl-wind

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-150, 40],
      zoom: 2.0,
      renderWorldCopies: false,
      maxBounds: [[-179, 12], [-104, 66]],
      minZoom: 1.8,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/fiord',
    }),
});

await map.addLayer({
  id: 'wind',
  type: 'wind',
  data: '/example-data/wind-pacific.geojson',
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
