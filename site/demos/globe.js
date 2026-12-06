import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: async (container) => {
    const basemap = new MapLibreMap({
      container,
      center: [18, 23],
      zoom: 1.4,
      attributionControl: { compact: false },
      style: 'https://tiles.openfreemap.org/styles/liberty',
    });
    await basemap.once('style.load');
    basemap.setProjection({ type: 'globe' });
    return basemap;
  },
});

await map.addComponent({
  id: 'navigation',
  type: 'control',
  position: 'top-right',
  offsetX: -12,
  offsetY: 12,
  buttons: ['zoom-in', 'zoom-out', 'reset-view'],
});
