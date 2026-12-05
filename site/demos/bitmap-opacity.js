import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [6.85, 45.85], zoom: 9.65, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#31465f',
});

await map.addLayer({
  id: 'bitmap',
  type: 'bitmap',
  image: '/example-data/alps-relief.png',
  bounds: [6.6796875, 45.583289756, 7.03125, 46.073230625],
  opacity: 0.8,
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'opaque',
      label: 'Full opacity',
      icon: '100%',
      onClick: ({ map }) => map.updateLayer('bitmap', { opacity: 1 }),
    },
    {
      id: 'translucent',
      label: 'Half opacity',
      icon: '50%',
      onClick: ({ map }) => map.updateLayer('bitmap', { opacity: 0.5 }),
    },
  ],
});
