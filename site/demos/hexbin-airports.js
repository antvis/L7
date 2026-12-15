import { Map, tdtStyle } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// 生产环境请切换为自己的 Key。
const token = 'b72aa81ac2b3cae941d1eb213499e15e';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [115, 30],
      zoom: 3.15,
      renderWorldCopies: false,
      style: tdtStyle(token, 'vector'),
    }),
});

await map.addLayer({
  id: 'hexagon',
  type: 'hexagon',
  data: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/airports.geojson',
  radiusMeters: 92_000,
  fill: {
    field: 'count',
    scale: {
      type: 'threshold',
      domain: [2, 3, 5],
      range: ['#395784', '#667ac0', '#b594e5', '#ffb2d4'],
    },
  },
});
