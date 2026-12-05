import { Map, tableFromGeoJSON } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [-19, 7], zoom: 2.4, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#50404e',
});

const data = await fetch('/example-data/cities.geojson').then((response) => response.json());

const table = tableFromGeoJSON({
  ...data,
  features: data.features.filter(({ properties }) => properties.population > 5_000_000),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  data: table,
  getRadius: 8,
  getFillColor: '#db7f50',
});

await map.addLayer({
  id: 'text',
  type: 'text',
  data: table,
  getText: { field: 'name' },
  getSize: 13,
  getColor: '#fff2c9',
  outlineColor: '#39252b',
});
