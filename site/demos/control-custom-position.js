import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Adapted from OpenLayers Custom control: https://openlayers.org/en/latest/examples/custom-controls.html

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
  id: 'cities',
  type: 'point',
  // GeoNames city locations with names, population counts, and capital flags.
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  radius: 5,
  fill: '#86d3bb',
});

const pin = document.createElement('span');
pin.textContent = '⌖';
pin.style.color = '#006e6c';

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'london',
      label: 'Go to London',
      icon: pin,
      onClick: ({ map }) => map.setCamera({ longitude: -0.1276, latitude: 51.5072, zoom: 6.5 }),
    },
  ],
});
