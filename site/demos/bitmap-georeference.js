import { Map } from '@antv/l7';

// Adapted from OpenLayers Static Image: https://openlayers.org/en/latest/examples/static-image.html

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [6.85, 45.85], zoom: 9.65, wrapLongitude: false },
});

await map.addLayer({
  id: 'bitmap',
  type: 'bitmap',
  image: '/example-data/alps-relief.png',
  bounds: [6.6796875, 45.583289756, 7.03125, 46.073230625],
});
