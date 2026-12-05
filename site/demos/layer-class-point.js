import { Map, PointLayer, tableFromGeoJSON } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [14, 48], zoom: 3.05, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#3a4e60',
});

const data = await fetch('/example-data/cities.geojson').then((response) => response.json());

const table = tableFromGeoJSON(data);
const layer = new PointLayer(table, {
  id: 'cities',
  getRadius: ({ properties }) => (properties.capital ? 7 : 4),
  getFillColor: '#97d9ef',
});
await map.addLayer(layer);
