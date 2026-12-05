import { Map } from '@antv/l7';

// Adapted from deck.gl TripsLayer: https://deck.gl/docs/api-reference/geo-layers/trips-layer

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [-73.98, 40.73], zoom: 11.4, wrapLongitude: false },
});

const data = '/example-data/nyc-trips.geojson';
await map.addLayer({
  id: 'streets',
  type: 'line',
  data,
  getColor: '#314561',
  getWidth: 1,
  opacity: 0.7,
});

await map.addLayer({
  id: 'trips',
  type: 'trips',
  data,
  getColor: ({ properties }) => (properties.vendor === 0 ? '#79ebdc' : '#ff9987'),
  getWidth: 3.5,
  speed: 14,
  trailLength: 95,
});
