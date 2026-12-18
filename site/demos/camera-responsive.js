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
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  // GeoNames city locations with names, population counts, and capital flags.
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  radius: 4,
  fill: '#8be8d5',
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'bottom-left',
  offsetX: 14,
  offsetY: -14,
  buttons: [
    {
      id: 'resize',
      label: 'Toggle map width',
      icon: 'Resize',
      onClick: ({ map }) => {
        const container = map.getContainer();
        container.style.width = container.style.width ? '' : '72%';
      },
    },
  ],
});
