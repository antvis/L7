import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [1, 46], zoom: 3.9, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#36485e',
});

const airports = {
  id: 'airports',
  type: 'point',
  data: '/example-data/airports.geojson',
  getRadius: 5,
  getFillColor: '#faca8f',
};
await map.addLayer(airports);

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'toggle-airports',
      label: 'Add or remove airports',
      icon: 'Airports',
      async onClick({ map }) {
        if (map.getLayer('airports')) map.removeLayer('airports');
        else await map.addLayer(airports);
      },
    },
  ],
});
