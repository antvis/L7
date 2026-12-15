import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-151, 62],
      zoom: 3.75,
      renderWorldCopies: false,
      maxBounds: [[-175, 47], [-125, 73]],
      minZoom: 3,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/fiord',
    }),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  data: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/earthquakes.geojson',
  radius: 5,
  fill: {
    field: 'depth',
    scale: { type: 'linear', domain: [0, 180], range: ['#81dece', '#ff9575'], clamp: true },
  },
  opacity: 0.76,
});
