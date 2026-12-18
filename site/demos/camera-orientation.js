import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-122.65, 37.86],
      zoom: 7.3,
      pitch: 48,
      bearing: -28,
      renderWorldCopies: false,
      maxBounds: [[-128, 33], [-116, 43]],
      minZoom: 6,
      maxPitch: 48,
      style: 'https://tiles.openfreemap.org/styles/positron',
    }),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  // NGA World Port Index points with port names, ranks, and types.
  data: 'https://mdn.alipayobjects.com/afts/file/5HHhSb9glyoAAAAAZ0AAAAgAetugAQFr',
  radius: 6,
  fill: '#ffc785',
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'top',
      label: 'Top down',
      icon: '2D',
      onClick: ({ map }) => map.setCamera({ pitch: 0, bearing: 0 }),
    },
    {
      id: 'oblique',
      label: 'Oblique',
      icon: '3D',
      onClick: ({ map }) => map.setCamera({ pitch: 48, bearing: -28 }),
    },
  ],
});
