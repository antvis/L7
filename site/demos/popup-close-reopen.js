import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-8, 41],
      zoom: 4.5,
      renderWorldCopies: false,
      maxBounds: [[-28, 27], [42, 72]],
      minZoom: 2,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

await map.addLayer({
  id: 'cities',
  type: 'point',
  // GeoNames city locations with names, population counts, and capital flags.
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  radius: 5,
  fill: '#86d3bb',
});

await map.addComponent({
  id: 'harbor',
  type: 'popup',
  coordinates: [-9.14, 38.72],
  content: 'Lisbon · Tagus estuary',
  offsetY: -13,
  closeButton: true,
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'reopen',
      label: 'Reopen Lisbon popup',
      icon: 'Lisbon',
      onClick: ({ map }) => map.updateComponent('harbor', { visible: true }),
    },
  ],
});
