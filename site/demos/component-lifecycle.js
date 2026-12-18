import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [16, 46],
      zoom: 3.9,
      renderWorldCopies: false,
      maxBounds: [[-28, 27], [42, 72]],
      minZoom: 2,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

await map.addLayer({
  id: 'line',
  type: 'line',
  // Natural Earth river and lake centerlines with names and scale ranks.
  data: 'https://mdn.alipayobjects.com/afts/file/MdqkT4x4lgsAAAAAgFAAAAgAetugAQFr',
  strokeWidth: 1.8,
  stroke: '#e4c98c',
});

await map.addComponent({
  id: 'distance',
  type: 'scale',
  offsetX: 16,
  offsetY: -16,
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'toggle-scale',
      label: 'Toggle scale bar',
      icon: 'Scale',
      async onClick({ map }) {
        if (map.getComponent('distance')) map.removeComponent('distance');
        else await map.addComponent({ id: 'distance', type: 'scale', offsetX: 16, offsetY: -16 });
      },
    },
  ],
});
