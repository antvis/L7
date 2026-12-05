import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [-98, 39], zoom: 2.85, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#556b69',
});

await map.addLayer({
  id: 'point',
  type: 'point',
  data: '/example-data/cities.geojson',
  getRadius: 4,
  getFillColor: '#e18e7d',
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'country',
      label: 'United States',
      icon: 'US',
      onClick: ({ map }) => map.setCamera({ longitude: -98, latitude: 39, zoom: 2.85 }),
    },
    {
      id: 'metro',
      label: 'New York',
      icon: 'NY',
      onClick: ({ map }) => map.setCamera({ longitude: -74, latitude: 40.7, zoom: 8 }),
    },
  ],
});
