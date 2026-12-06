import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Adapted from Mapbox WebGL Wind: https://github.com/mapbox/webgl-wind

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-40, 39],
      zoom: 1.9,
      renderWorldCopies: false,
      style: 'https://tiles.openfreemap.org/styles/fiord',
    }),
});

await map.addLayer({
  id: 'wind',
  type: 'wind',
  data: '/example-data/wind-atlantic.geojson',
  getColor: '#82dded',
  particleCount: 1600,
  trailLengthPixels: 16,
  speedFactor: 20_000,
});
