import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [16, 46], zoom: 3.9, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#435d6a',
});

await map.addLayer({
  id: 'line',
  type: 'line',
  data: '/example-data/rivers.geojson',
  getWidth: 1.8,
  getColor: '#e4c98c',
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
