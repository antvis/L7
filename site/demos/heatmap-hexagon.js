import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Hexagon-aggregated heatmap: global earthquakes binned into hexagonal cells,
// with color and height driven by the per-cell event count.

const map = new Map({
  container: 'map',
  map: (container) => new MapLibreMap({
    container,
    center: [140, -8],
    zoom: 1.35,
    pitch: 45,
    bearing: -18,
    renderWorldCopies: false,
    maxBounds: [[-185, -70], [185, 85]],
    minZoom: 0.8,
    maxPitch: 45,
    style: 'https://tiles.openfreemap.org/styles/dark',
  }),
});

await map.addLayer({
  id: 'heatmap-hexagon',
  type: 'hexagon',
  data: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/earthquakes.geojson',
  radiusMeters: 320_000,
  fill: {
    field: 'count',
    scale: {
      type: 'threshold',
      domain: [10, 40, 120],
      range: ['#22577a', '#38a3a5', '#f6c174', '#ef6351'],
    },
  },
  opacity: 0.9,
});
