import { Map } from '@antv/l7';

// Adapted from deck.gl PolygonLayer: https://deck.gl/docs/api-reference/layers/polygon-layer

const map = new Map({
  container: 'map',
  map: {
    type: 'none',
    center: [-74.005, 40.714],
    zoom: 13.15,
    pitch: 54,
    bearing: -22,
    wrapLongitude: false,
  },
});

await map.addLayer({
  id: 'polygon',
  type: 'polygon',
  data: '/example-data/nyc-buildings.geojson',
  getElevation: { field: 'height' },
  getFillColor: {
    field: 'height',
    scale: {
      type: 'threshold',
      domain: [40, 95, 170],
      range: ['#3a7c99', '#63aab5', '#87d1c3', '#f0d59e'],
    },
  },
});
