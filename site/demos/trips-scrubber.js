import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Adapted from deck.gl TripsLayer: https://deck.gl/docs/api-reference/geo-layers/trips-layer

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-73.98, 40.73],
      zoom: 11.4,
      renderWorldCopies: false,
      maxBounds: [[-82, 32], [-65, 49]],
      minZoom: 5,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/fiord',
    }),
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
  currentTime: 540,
  getWidth: 4,
  getColor: '#ffd178',
  trailLength: 140,
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'early',
      label: '9 minutes',
      icon: '09 min',
      onClick: ({ map }) => map.updateLayer('trips', { currentTime: 540 }),
    },
    {
      id: 'later',
      label: '20 minutes',
      icon: '20 min',
      onClick: ({ map }) => map.updateLayer('trips', { currentTime: 1200 }),
    },
  ],
});
