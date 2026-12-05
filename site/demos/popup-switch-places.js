import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [17, 40], zoom: 4.3, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#526b69',
});

await map.addLayer({
  id: 'cities',
  type: 'point',
  data: '/example-data/cities.geojson',
  getRadius: 5,
  getFillColor: '#86d3bb',
});

await map.addComponent({
  id: 'capital',
  type: 'popup',
  coordinates: [12.5, 41.9],
  content: 'Rome',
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
      id: 'rome',
      label: 'Show Rome',
      icon: 'Rome',
      onClick: ({ map }) =>
        map.updateComponent('capital', { coordinates: [12.5, 41.9], content: 'Rome' }),
    },
    {
      id: 'athens',
      label: 'Show Athens',
      icon: 'Athens',
      onClick: ({ map }) =>
        map.updateComponent('capital', { coordinates: [23.73, 37.98], content: 'Athens' }),
    },
  ],
});
