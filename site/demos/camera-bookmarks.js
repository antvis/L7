import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [14, 48],
      zoom: 3.05,
      renderWorldCopies: false,
      maxBounds: [[-28, 27], [42, 72]],
      minZoom: 2,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/liberty',
    }),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  // GeoNames city locations with names, population counts, and capital flags.
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  radius: 4,
  fill: '#ffcf82',
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'lisbon',
      label: 'Lisbon',
      icon: 'Lisbon',
      onClick: ({ map }) => map.setCenter([-9.14, 38.72]),
    },
    {
      id: 'paris',
      label: 'Paris',
      icon: 'Paris',
      onClick: ({ map }) => map.setCenter([2.35, 48.86]),
    },
    { id: 'rome', label: 'Rome', icon: 'Rome', onClick: ({ map }) => map.setCenter([12.5, 41.9]) },
  ],
});
