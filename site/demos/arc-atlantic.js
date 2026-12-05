import { Map } from '@antv/l7';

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
  map: { type: 'none', center: [-41, 48], zoom: 1.5, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#314657',
});

await map.addLayer({
  id: 'arc',
  type: 'arc',
  data,
  getColor: { field: 'color' },
  getWidth: 2.5,
});
