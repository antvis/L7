import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Adapted from deck.gl GridLayer: https://deck.gl/docs/api-reference/aggregation-layers/grid-layer

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [14, 48],
      zoom: 3.05,
      renderWorldCopies: false,
      maxBounds: [[-28, 27], [42, 72]],
      minZoom: 2,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/fiord',
    }),
});

await map.addLayer({
  id: 'grid',
  type: 'grid',
  data: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/ports.geojson',
  cellSizeMeters: 125_000,
  fill: {
    field: 'count',
    scale: {
      type: 'threshold',
      domain: [2, 4, 7],
      range: ['#31777e', '#51a69c', '#95d39a', '#ffdc93'],
    },
  },
  opacity: 0.85,
});
