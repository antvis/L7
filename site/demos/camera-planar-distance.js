import { Map } from '@antv/l7';

// Local meter coordinates derived from L7 2.x indoor geometry:
// https://github.com/antvis/L7/blob/master/examples/data/indoor-3d-map.json
const map = new Map({
  container: 'map',
  map: { type: 'simple' },
});
await map.ready;
map.fitBounds(
  [
    [-122, -73],
    [122, 73],
  ],
  { padding: 42 },
);

await map.addLayer({
  id: 'floor',
  type: 'polygon',
  data: '/example-data/indoor-floor.geojson',
  getFillColor: { field: 'color' },
});

await map.addComponent({
  id: 'scale',
  type: 'scale',
  offsetX: 16,
  offsetY: -16,
});
