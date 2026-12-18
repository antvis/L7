import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [22, 17],
      zoom: 2.0,
      renderWorldCopies: false,
      maxBounds: [[-83, -53], [32, 69]],
      minZoom: 1.5,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/fiord',
    }),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  // GeoNames city locations with names, population counts, and capital flags.
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  radius: {
    field: 'population',
    scale: { type: 'log', domain: [100_000, 30_000_000], range: [2, 14], clamp: true },
    fallback: 2,
  },
  fill: '#f6a9a3',
  opacity: 0.8,
});
