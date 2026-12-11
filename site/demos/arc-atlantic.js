import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Adapted from deck.gl ArcLayer: https://deck.gl/docs/api-reference/layers/arc-layer

// Airport coordinates are real. The links illustrate connections, independent of flight schedules.
const origin = [-0.46, 51.47];
const destinations = [
  [[-73.78, 40.64], '#ffb981'],
  [[-79.63, 43.68], '#ffa5ab'],
  [[-71.01, 42.36], '#d4b0ea'],
  [[-3.57, 40.47], '#66ead2'],
];
const data = {
  type: 'FeatureCollection',
  features: destinations.map(([coordinates, color]) => ({
    type: 'Feature',
    geometry: { type: 'LineString', coordinates: [origin, coordinates] },
    properties: { color },
  })),
};

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-41, 48],
      zoom: 1.5,
      renderWorldCopies: false,
      maxBounds: [[-111, 10], [33, 71]],
      minZoom: 1.4,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/fiord',
    }),
});

await map.addLayer({
  id: 'arc',
  type: 'arc',
  data,
  stroke: { field: 'color' },
  strokeWidth: 2.5,
});
