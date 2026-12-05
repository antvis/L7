import { Map } from '@antv/l7';

const origin = [121.47, 31.23];
const cities = [
  [[139.69, 35.69], '#9dc9ff'],
  [[103.82, 1.35], '#79edca'],
  [[151.21, -33.87], '#ffd595'],
  [[55.27, 25.20], '#f59bd9'],
  [[-0.13, 51.51], '#a8b6ff'],
  [[28.05, -26.20], '#7bd9e9'],
  [[77.21, 28.61], '#fdb5a2'],
];

const map = new Map({
  container: 'map',
  map: { type: 'none', wrapLongitude: false },
});
await map.ready;
map.fitBounds(
  [
    [-12, -42],
    [166, 72],
  ],
  { padding: 18 },
);

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: 'https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@v5.1.2/geojson/ne_110m_land.geojson',
  getFillColor: '#26384f',
});

await map.addLayer({
  id: 'routes',
  type: 'arc',
  data: {
    type: 'FeatureCollection',
    features: cities.map(([coordinates, color]) => ({
      type: 'Feature',
      properties: { color },
      geometry: { type: 'LineString', coordinates: [origin, coordinates] },
    })),
  },
  getColor: { field: 'color' },
  getWidth: 2,
});

await map.addLayer({
  id: 'cities',
  type: 'point',
  data: {
    type: 'FeatureCollection',
    features: [origin, ...cities.map(([coordinates]) => coordinates)].map((coordinates) => ({
      type: 'Feature',
      geometry: { type: 'Point', coordinates },
    })),
  },
  getFillColor: '#ffffff',
  getRadius: 4,
});
