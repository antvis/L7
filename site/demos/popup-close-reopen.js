import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [-8, 41], zoom: 4.5, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#324657',
});

await map.addLayer({
  id: 'cities',
  type: 'point',
  data: '/example-data/cities.geojson',
  getRadius: 5,
  getFillColor: '#86d3bb',
});

await map.addComponent({
  id: 'harbor',
  type: 'popup',
  coordinates: [-9.14, 38.72],
  content: 'Lisbon · Tagus estuary',
  offsetY: -13,
  closeButton: true,
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'reopen',
      label: 'Reopen Lisbon popup',
      icon: 'Lisbon',
      onClick: ({ map }) => map.updateComponent('harbor', { visible: true }),
    },
  ],
});
