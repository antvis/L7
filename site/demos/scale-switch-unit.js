import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-85, 47],
      zoom: 4.0,
      renderWorldCopies: false,
      maxBounds: [[-114, 27], [-54, 65]],
      minZoom: 2.5,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/positron',
    }),
});

await map.addLayer({
  id: 'polygon',
  type: 'polygon',
  // HydroLAKES polygons for the 3,000 largest lakes, with area in km².
  data: 'https://mdn.alipayobjects.com/afts/file/xIEoQJfoxOsAAAAAgNAAAAgAetugAQFr',
  fill: '#498dbb',
});

await map.addComponent({
  id: 'distance',
  type: 'scale',
  offsetX: 16,
  offsetY: -16,
  maxWidth: 140,
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'metric',
      label: 'Metric scale',
      icon: 'km',
      onClick: ({ map }) => map.updateComponent('distance', { unit: 'metric' }),
    },
    {
      id: 'imperial',
      label: 'Imperial scale',
      icon: 'mi',
      onClick: ({ map }) => map.updateComponent('distance', { unit: 'imperial' }),
    },
  ],
});
