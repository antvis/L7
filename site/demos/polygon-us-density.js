import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Adapted from Leaflet Choropleth tutorial: https://leafletjs.com/examples/choropleth/

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-98, 39],
      zoom: 2.85,
      renderWorldCopies: false,
      maxBounds: [[-166, 7], [-41, 73]],
      minZoom: 1.8,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/positron',
    }),
});

await map.addLayer({
  id: 'polygon',
  type: 'polygon',
  opacity: 0.76,
  // U.S. state boundaries and population density from the Leaflet choropleth sample.
  data: 'https://mdn.alipayobjects.com/afts/file/8R98T7u2TpoAAAAARXAAAAgAetugAQFr',
  fill: {
    field: 'density',
    scale: {
      type: 'threshold',
      domain: [10, 30, 60, 100, 250],
      range: ['#ffe6aa', '#ffc875', '#ffab59', '#f38151', '#d6564c', '#a23551'],
    },
  },
});
