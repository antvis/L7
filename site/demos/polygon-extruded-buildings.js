import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Adapted from deck.gl PolygonLayer: https://deck.gl/docs/api-reference/layers/polygon-layer

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-74.005, 40.714],
      zoom: 13.15,
      pitch: 54,
      bearing: -22,
      renderWorldCopies: false,
      maxBounds: [[-82, 32], [-65, 49]],
      minZoom: 6,
      maxPitch: 54,
      style: 'https://tiles.openfreemap.org/styles/fiord',
    }),
});

await map.addLayer({
  id: 'polygon',
  type: 'polygon',
  data: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/nyc-buildings.geojson',
  elevation: { field: 'height' },
  fill: {
    field: 'height',
    scale: {
      type: 'threshold',
      domain: [40, 95, 170],
      range: ['#3a7c99', '#63aab5', '#87d1c3', '#f0d59e'],
    },
  },
});
