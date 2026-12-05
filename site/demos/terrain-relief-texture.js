import { Map } from '@antv/l7';

// Adapted from deck.gl TerrainLayer: https://deck.gl/docs/api-reference/geo-layers/terrain-layer

const terrain = await fetch('/example-data/alps-dem.json').then((response) => response.json());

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
  data: terrain,
  image: '/example-data/alps-relief.png',
  elevationScale: 1.3,
});
