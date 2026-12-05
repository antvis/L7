import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [14, 48], zoom: 3.05, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#40524f',
});

await map.addLayer({
  id: 'point',
  type: 'point',
  data: '/example-data/cities.geojson',
  getRadius: 4,
  getFillColor: '#ffcf82',
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'lisbon',
      label: 'Lisbon',
      icon: 'Lisbon',
      onClick: ({ map }) => map.setCenter([-9.14, 38.72]),
    },
    {
      id: 'paris',
      label: 'Paris',
      icon: 'Paris',
      onClick: ({ map }) => map.setCenter([2.35, 48.86]),
    },
    { id: 'rome', label: 'Rome', icon: 'Rome', onClick: ({ map }) => map.setCenter([12.5, 41.9]) },
  ],
});
