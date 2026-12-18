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
  // Natural Earth land rendered as one zoom-0 Web Mercator tile.
  data: 'https://mdn.alipayobjects.com/afts/file/sp6ZTYa8ggMAAAAARXAAAAgAetugAQFr' + '#{z}/{x}/{y}',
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
