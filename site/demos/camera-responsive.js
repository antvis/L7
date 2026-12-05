import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [14, 48], zoom: 3.05, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#354f62',
});

await map.addLayer({
  id: 'point',
  type: 'point',
  data: '/example-data/cities.geojson',
  getRadius: 4,
  getFillColor: '#8be8d5',
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'bottom-left',
  offsetX: 14,
  offsetY: -14,
  buttons: [
    {
      id: 'resize',
      label: 'Toggle map width',
      icon: 'Resize',
      onClick: ({ map }) => {
        const container = map.getContainer();
        container.style.width = container.style.width ? '' : '72%';
      },
    },
  ],
});
