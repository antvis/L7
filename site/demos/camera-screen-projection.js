import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [14, 48], zoom: 3.05, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#42566b',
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
