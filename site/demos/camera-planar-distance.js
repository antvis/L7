import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'cartesian', metersPerUnit: 1 },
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
  data: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/indoor-floor.geojson',
  fill: { field: 'color' },
});

await map.addComponent({
  id: 'scale',
  type: 'scale',
  offsetX: 16,
  offsetY: -16,
});
