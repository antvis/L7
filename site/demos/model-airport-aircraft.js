import { Map } from '@antv/l7';

// Adapted from deck.gl ScenegraphLayer: https://deck.gl/docs/api-reference/mesh-layers/scenegraph-layer. Boeing 747 by manilov.ap, CC BY 4.0.

const map = new Map({
  container: 'map',
  map: {
    type: 'none',
    center: [-122.38, 37.615],
    zoom: 13.6,
    pitch: 46,
    bearing: 18,
    wrapLongitude: false,
  },
});

await map.addLayer({
  id: 'model',
  type: 'model',
  data: '/example-data/airplane.glb',
  coordinates: [-122.38, 37.615, 32],
  scale: 32,
  rotation: [0, 0, 30],
});
