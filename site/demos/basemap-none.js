import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [14, 48], zoom: 3.2, wrapLongitude: false },
});

await map.addLayer({
  id: 'ports',
  type: 'point',
  data: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/ports.geojson',
  radius: 3.5,
  fill: '#8be1cc',
});
