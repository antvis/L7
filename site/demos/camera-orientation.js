import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: {
    type: 'none',
    center: [-122.65, 37.86],
    zoom: 7.3,
    pitch: 48,
    bearing: -28,
    wrapLongitude: false,
  },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#33645e',
});

await map.addLayer({
  id: 'point',
  type: 'point',
  data: '/example-data/ports.geojson',
  getRadius: 6,
  getFillColor: '#ffc785',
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
