import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'simple' },
});

const rooms = [
  [8, 174, 167, 105, '#535b96', 'Gallery'],
  [182, 174, 226, 105, '#3b786f', 'Studio'],
  [8, 8, 130, 132, '#426fa4', 'Lobby'],
  [145, 8, 131, 132, '#735890', 'Library'],
  [283, 8, 125, 132, '#a76062', 'Lounge'],
];

const rectangle = (x, y, w, h) => [
  [x, y],
  [x + w, y],
  [x + w, y + h],
  [x, y + h],
  [x, y],
];

await map.ready;
map.fitBounds(
  [
    [0, 0],
    [416, 287],
  ],
  { padding: 36 },
);

await map.addLayer({
  id: 'building',
  type: 'polygon',
  data: {
    type: 'FeatureCollection',
    features: [{
      type: 'Feature',
      geometry: { type: 'Polygon', coordinates: [rectangle(0, 0, 416, 287)] },
    }],
  },
  getFillColor: '#252d43',
});

await map.addLayer({
  id: 'rooms',
  type: 'polygon',
  data: {
    type: 'FeatureCollection',
    features: rooms.map(([x, y, w, h, color]) => ({
      type: 'Feature',
      properties: { color },
      geometry: { type: 'Polygon', coordinates: [rectangle(x, y, w, h)] },
    })),
  },
  getFillColor: { field: 'color' },
});

await map.addLayer({
  id: 'labels',
  type: 'text',
  data: {
    type: 'FeatureCollection',
    features: rooms.map(([x, y, w, h, , name]) => ({
      type: 'Feature',
      properties: { name },
      geometry: { type: 'Point', coordinates: [x + w / 2, y + h / 2] },
    })),
  },
  getText: { field: 'name' },
  getColor: '#ffffff',
  getSize: 15,
});
