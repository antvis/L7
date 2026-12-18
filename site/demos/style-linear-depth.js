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
  // USGS snapshot of M2.5+ earthquakes with location, depth, and magnitude.
  data: 'https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr',
  radius: 5,
  fill: {
    field: 'depth',
    scale: { type: 'linear', domain: [0, 180], range: ['#81dece', '#ff9575'], clamp: true },
  },
  opacity: 0.76,
});
