import { Map } from '@antv/l7';

// Adapted from deck.gl HexagonLayer: https://deck.gl/docs/api-reference/aggregation-layers/hexagon-layer

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [-151, 62], zoom: 3.75, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#243950',
});

await map.addLayer({
  id: 'hexagon',
  type: 'hexagon',
  data: '/example-data/earthquakes.geojson',
  radiusMeters: 63_000,
  getFillColor: {
    field: 'count',
    scale: {
      type: 'threshold',
      domain: [5, 20, 60],
      range: ['#406d89', '#5daeb1', '#f6c174', '#ff795b'],
    },
  },
  opacity: 0.88,
});
