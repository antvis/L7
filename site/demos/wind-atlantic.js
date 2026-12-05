import { Map } from '@antv/l7';

// Adapted from Mapbox WebGL Wind: https://github.com/mapbox/webgl-wind

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [-40, 39], zoom: 1.9, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#293f52',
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
