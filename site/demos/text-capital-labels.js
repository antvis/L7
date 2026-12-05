import { Map } from '@antv/l7';

const data = await fetch('/example-data/cities.geojson').then((response) => response.json());

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [14, 48], zoom: 3.05, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#243950',
});

await map.addLayer({
  id: 'text',
  type: 'text',
  data: { ...data, features: data.features.filter(({ properties }) => properties.capital) },
  getText: { field: 'name' },
  getSize: 13,
  getColor: '#f9dbaf',
  outlineColor: '#233346',
});
