import { Map } from '@antv/l7';

// Adapted from deck.gl GridLayer: https://deck.gl/docs/api-reference/aggregation-layers/grid-layer

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [14, 48], zoom: 3.05, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#243950',
});

await map.addLayer({
  id: 'grid',
  type: 'grid',
  data: '/example-data/ports.geojson',
  cellSizeMeters: 125_000,
  getFillColor: {
    field: 'count',
    scale: {
      type: 'threshold',
      domain: [2, 4, 7],
      range: ['#31777e', '#51a69c', '#95d39a', '#ffdc93'],
    },
  },
  opacity: 0.85,
});
