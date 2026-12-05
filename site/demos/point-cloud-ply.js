import { Map } from '@antv/l7';

// Adapted from deck.gl Point cloud: https://deck.gl/docs/api-reference/layers/point-cloud-layer

const map = new Map({
  container: 'map',
  map: {
    type: 'none',
    center: [6.85, 45.83],
    zoom: 8.7,
    pitch: 52,
    bearing: -22,
    wrapLongitude: false,
  },
});

await map.addLayer({
  id: 'point-cloud',
  type: 'point-cloud',
  data: '/example-data/alps-cloud.ply',
  coordinates: [6.85547, 45.82826],
  pointSize: 3,
});
