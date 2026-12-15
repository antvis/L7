import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'globe', center: [146, 30], zoom: -0.05 },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  fill: '#427069',
});

await map.addLayer({
  id: 'cities',
  type: 'point',
  data: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/cities.geojson',
  radius: 5,
  fill: '#86d3bb',
});

await map.addComponent({
  id: 'tokyo',
  type: 'popup',
  coordinates: [139.69, 35.69],
  content: 'Tokyo',
  closeButton: false,
  offsetY: -14,
});

await map.addComponent({
  id: 'sf',
  type: 'popup',
  coordinates: [-122.42, 37.77],
  content: 'San Francisco',
  closeButton: false,
  offsetY: -14,
});
