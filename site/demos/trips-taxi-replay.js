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

const data = 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/nyc-trips.geojson';
await map.addLayer({
  id: 'streets',
  type: 'line',
  data,
  stroke: '#314561',
  strokeWidth: 1,
  opacity: 0.7,
});

await map.addLayer({
  id: 'trips',
  type: 'trips',
  data,
  stroke: ({ properties }) => (properties.vendor === 0 ? '#79ebdc' : '#ff9987'),
  strokeWidth: 3.5,
  speed: 14,
  trailDuration: 95,
});
