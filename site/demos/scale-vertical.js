import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [8, 50],
      zoom: 4.0,
      renderWorldCopies: false,
      maxBounds: [[-28, 27], [42, 72]],
      minZoom: 2,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/positron',
    }),
});

await map.addLayer({
  id: 'line',
  type: 'line',
  data: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/rivers.geojson',
  strokeWidth: 2.2,
  stroke: '#91e2db',
});

await map.addComponent({
  id: 'scale',
  type: 'scale',
  position: 'right',
  offsetX: -20,
  maxWidth: 135,
  unit: 'metric',
});
