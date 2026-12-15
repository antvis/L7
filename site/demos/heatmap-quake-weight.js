import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-122, 39],
      zoom: 4.1,
      renderWorldCopies: false,
      maxBounds: [[-139, 23], [-104, 55]],
      minZoom: 3,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/fiord',
    }),
});

await map.addLayer({
  id: 'heatmap',
  type: 'heatmap',
  data: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/earthquakes.geojson',
  weight: ({ properties }) => Math.max(0, properties.magnitude),
  radiusPixels: 28,
  intensity: 0.042,
  colorRamp: ['#28163800', '#704083', '#d3678e', '#ffb57d', '#fff0ab'],
});
