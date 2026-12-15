import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [113.9, 22.5],
      zoom: 9,
      maxBounds: [[108, 18], [122, 28]],
      minZoom: 5,
      maxPitch: 0,
      renderWorldCopies: false,
      style: {
        version: 8,
        sources: {
          shipxy: {
            type: 'raster',
            tiles: ['https://gdtc.shipxy.com/tile.g?l=en&m=d&z={z}&x={x}&y={y}'],
            tileSize: 256,
            maxzoom: 12,
            attribution:
              '© <a href="https://www.shipxy.com/" target="_blank" rel="noopener">船讯网 shipxy</a>',
          },
        },
        layers: [{ id: 'shipxy', type: 'raster', source: 'shipxy' }],
      },
    }),
});

await map.addComponent({
  id: 'navigation',
  type: 'control',
  position: 'bottom-right',
  offsetX: -16,
  offsetY: -30,
  buttons: ['zoom-in', 'zoom-out', 'reset-view'],
});

await map.addComponent({
  id: 'scale',
  type: 'scale',
  position: 'bottom-left',
  offsetX: 16,
  offsetY: -16,
});
