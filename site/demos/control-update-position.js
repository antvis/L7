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
  id: 'line',
  type: 'line',
  // Natural Earth river and lake centerlines with names and scale ranks.
  data: 'https://mdn.alipayobjects.com/afts/file/MdqkT4x4lgsAAAAAgFAAAAgAetugAQFr',
  stroke: '#9ad9ee',
  strokeWidth: 2,
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    'zoom-in',
    'zoom-out',
    {
      id: 'move',
      label: 'Move toolbar',
      icon: 'Move',
      onClick: ({ map }) => {
        const atTop = map.getComponent('tools').options.position === 'top-right';
        return map.updateComponent('tools', {
          position: atTop ? 'bottom-left' : 'top-right',
          offsetX: atTop ? 14 : -14,
          offsetY: atTop ? -14 : 14,
        });
      },
    },
  ],
});
