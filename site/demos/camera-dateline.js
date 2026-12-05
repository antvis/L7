import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [172, 0], zoom: 1.6, wrapLongitude: true },
});

await map.addLayer({
  id: 'world',
  type: 'raster-tile',
  data: '/example-data/world-tile.png' + '#{z}/{x}/{y}',
  maxZoom: 0,
});

const data = await fetch('/example-data/cities.geojson').then((response) => response.json());

await map.addLayer({
  id: 'point',
  type: 'point',
  data,
  getRadius: 7,
  getFillColor: '#8ae5d4',
});

await map.addComponent({
  id: 'note',
  type: 'popup',
  coordinates: [178.44, -18.14],
  content: 'Suva',
  closeButton: false,
  offsetY: -14,
});
