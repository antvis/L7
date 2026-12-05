import { Map } from '@antv/l7';

// Adapted from Leaflet Choropleth tutorial: https://leafletjs.com/examples/choropleth/

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [-98, 39], zoom: 2.85, wrapLongitude: false },
});

await map.addLayer({
  id: 'polygon',
  type: 'polygon',
  data: '/example-data/us-states.geojson',
  getFillColor: {
    field: 'density',
    scale: {
      type: 'threshold',
      domain: [10, 30, 60, 100, 250],
      range: ['#ffe6aa', '#ffc875', '#ffab59', '#f38151', '#d6564c', '#a23551'],
    },
  },
});
