import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [126, 0], zoom: 3.5, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#263d51',
});

const data = await fetch('/example-data/countries.geojson').then((response) => response.json());

const islands = {
  ...data,
  features: data.features.filter(({ geometry }) => geometry.coordinates.length > 1),
};

await map.addLayer({
  id: 'polygon',
  type: 'polygon',
  data: islands,
  getFillColor: '#4bb8a7',
});
