import { Map } from '@antv/l7';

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
  id: 'terrain',
  type: 'terrain',
  data: '/example-data/alps-dem.tif',
  image: '/example-data/alps-relief.png',
  elevationScale: 1.6,
});
