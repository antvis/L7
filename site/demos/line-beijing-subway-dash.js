import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      bounds: [[116.10, 39.67], [116.69, 40.21]],
      fitBoundsOptions: { padding: 24 },
      renderWorldCopies: false,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

await map.addLayer({
  id: 'subway-lines',
  type: 'line',
  data: 'https://gw.alipayobjects.com/os/basement_prod/0d2f0113-f48b-4db9-8adc-a3937243d5a3.json',
  getWidth: 1.5,
  getDashArray: [5, 5],
  getColor: {
    field: '标准名称',
    scale: { type: 'ordinal', range: ['#5B8FF9', '#5CCEA1', '#F6BD16'] },
  },
});
