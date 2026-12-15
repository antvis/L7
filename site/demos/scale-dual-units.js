import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-123, 37.9],
      zoom: 6.9,
      renderWorldCopies: false,
      maxBounds: [[-128, 33], [-116, 43]],
      minZoom: 5,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  data: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/ports.geojson',
  radius: 5,
  fill: '#f1c480',
});

await map.addComponent({
  id: 'metric',
  type: 'scale',
  position: 'bottom-left',
  offsetX: 16,
  offsetY: -16,
  unit: 'metric',
});

await map.addComponent({
  id: 'imperial',
  type: 'scale',
  position: 'bottom-right',
  offsetX: -16,
  offsetY: -38,
  unit: 'imperial',
});
