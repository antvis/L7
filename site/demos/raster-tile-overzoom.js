import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [6, 24],
      zoom: 0.8,
      renderWorldCopies: false,
      maxBounds: [[-83, -53], [32, 69]],
      minZoom: 1.5,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/fiord',
    }),
});

await map.addLayer({
  id: 'raster-tile',
  type: 'raster-tile',
  data: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/world-tile.png' + '#{z}/{x}/{y}',
  maxTileZoom: 0,
  opacity: 0.52,
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: ['zoom-in', 'zoom-out', 'reset-view'],
});
