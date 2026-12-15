import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Adapted from MapLibre GL JS Data-driven circles: https://maplibre.org/maplibre-gl-js/docs/examples/data-driven-circle-colors/

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-122, 39],
      zoom: 4.1,
      renderWorldCopies: false,
      maxBounds: [[-139, 23], [-104, 55]],
      minZoom: 3,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  data: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/earthquakes.geojson',
  radius: {
    field: 'magnitude',
    scale: { type: 'sqrt', domain: [0, 7], range: [1.8, 14], clamp: true },
  },
  fill: '#f7aa70',
  opacity: 0.72,
});
