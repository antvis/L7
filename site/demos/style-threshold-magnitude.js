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
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  data: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/earthquakes.geojson',
  radius: 5,
  fill: {
    field: 'magnitude',
    scale: { type: 'threshold', domain: [2, 4], range: ['#7b93cc', '#ffd37c', '#ff887a'] },
  },
  opacity: 0.73,
});
