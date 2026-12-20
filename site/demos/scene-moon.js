import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: {
    type: 'globe', center: [0, 0], zoom: -0.2,
    atmosphere: { color: '#9aa0a6', thickness: 0.03, opacity: 0.4 },
  },
});

await map.addLayer({
  id: 'moon', type: 'bitmap',
  // NASA LRO LROC WAC global mosaic (public domain).
  image: 'https://svs.gsfc.nasa.gov/vis/a000000/a004700/a004720/lroc_color_poles_1k.jpg',
  bounds: [-180, -90, 180, 90],
});
