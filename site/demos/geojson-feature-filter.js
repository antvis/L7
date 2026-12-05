import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [6, 24], zoom: 0.8, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#263d51',
});

const data = await fetch('/example-data/cities.geojson').then((response) => response.json());

const largeCities = {
  ...data,
  features: data.features.filter(({ properties }) => properties.population > 5_000_000),
};

await map.addLayer({
  id: 'point',
  type: 'point',
  data: largeCities,
  getRadius: 6,
  getFillColor: '#ff9c6b',
});
