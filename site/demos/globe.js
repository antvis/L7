import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const bounds = [[-103, -45], [-55, 30]];
const map = new Map({
  container: 'map',
  map: async (container) => {
    const basemap = new MapLibreMap({
      container,
      center: [-86, 9],
      zoom: 1.5,
      attributionControl: { compact: false },
      minZoom: 1.3,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/liberty',
    });
    await basemap.once('style.load');
    basemap.setProjection({ type: 'globe' });
    basemap.setMaxBounds(bounds);
    // MapLibre 5 does not enforce longitude bounds in globe projection.
    basemap.on('move', () => {
      const { lng, lat } = basemap.getCenter().wrap();
      const longitude = Math.max(bounds[0][0], Math.min(bounds[1][0], lng));
      const latitude = Math.max(bounds[0][1], Math.min(bounds[1][1], lat));
      if (longitude !== lng || latitude !== lat) basemap.jumpTo({ center: [longitude, latitude] });
    });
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
