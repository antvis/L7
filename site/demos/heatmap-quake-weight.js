import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [-122, 39], zoom: 4.1, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#40314e',
});

await map.addLayer({
  id: 'heatmap',
  type: 'heatmap',
  data: '/example-data/earthquakes.geojson',
  getWeight: ({ properties }) => Math.max(0, properties.magnitude),
  radiusPixels: 28,
  intensity: 0.042,
  colorRange: ['#28163800', '#704083', '#d3678e', '#ffb57d', '#fff0ab'],
});
