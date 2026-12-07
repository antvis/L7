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

await map.addComponent({
  id: 'paris',
  type: 'popup',
  coordinates: [2.35, 48.86],
  content: 'Paris',
  closeButton: false,
  offsetY: -14,
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'project',
      label: 'Project Paris',
      icon: 'Paris · px',
      onClick: ({ map }) => {
        const pixel = map.project([2.35, 48.86]);
        if (pixel)
          void map.updateComponent('paris', {
            content: `Paris · ${pixel.map(Math.round).join(', ')} px`,
          });
      },
    },
  ],
});
