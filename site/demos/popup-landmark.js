import { Map } from '@antv/l7';

// Adapted from Leaflet Opening a popup: https://leafletjs.com/examples/quick-start/

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [2.35, 48.86], zoom: 5.0, wrapLongitude: false },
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
  id: 'note',
  type: 'popup',
  coordinates: [2.2945, 48.8584],
  content: 'Eiffel Tower · Paris',
  closeButton: false,
  offsetY: -14,
});
