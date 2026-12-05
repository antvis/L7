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

const terrain = await fetch('/example-data/alps-dem.json').then((response) => response.json());

await map.addLayer({
  id: 'terrain',
  type: 'terrain',
  data: terrain,
  color: '#99c5bd',
  elevationScale: 1.6,
});
