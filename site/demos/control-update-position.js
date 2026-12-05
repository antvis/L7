import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [14, 48], zoom: 3.05, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#324657',
});

await map.addLayer({
  id: 'line',
  type: 'line',
  data: '/example-data/rivers.geojson',
  getColor: '#9ad9ee',
  getWidth: 2,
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
