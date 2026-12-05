import { Map } from '@antv/l7';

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

const data = await fetch('/example-data/ports.geojson').then((response) => response.json());

const features = data.features.filter(
  ({
    geometry: {
      coordinates: [x, y],
    },
  }) => x >= -2 && x <= 10 && y >= 51 && y <= 59,
);
const xs = features.map(({ geometry }) => geometry.coordinates[0]);
const ys = features.map(({ geometry }) => geometry.coordinates[1]);

map.fitBounds(
  [
    [Math.min(...xs), Math.min(...ys)],
    [Math.max(...xs), Math.max(...ys)],
  ],
  { padding: 48 },
);

await map.addLayer({
  id: 'point',
  type: 'point',
  data: { ...data, features },
  getRadius: 4,
  getFillColor: '#a3eac9',
});
