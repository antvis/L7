import { Map, tableFromGeoJSON } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [14, 48], zoom: 3.05, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#263d51',
});

const data = await fetch('/example-data/cities.geojson').then((response) => response.json());

const table = tableFromGeoJSON({
  ...data,
  features: data.features.filter(({ properties }) => properties.population > 2_800_000),
});

await map.addLayer({
  id: 'text',
  type: 'text',
  data: table,
  getText: { field: 'name' },
  getSize: 15,
  getColor: '#f7e7b7',
  outlineColor: '#1d2e45',
});
