import { Map } from '@antv/l7';

// Real indoor geometry from L7 2.x: https://github.com/antvis/L7/blob/master/examples/data/indoor-3d-map.json
const floor = await fetch('/example-data/indoor-floor.geojson').then((response) => response.json());

const container = document.getElementById('map');
container.style.background = 'radial-gradient(ellipse at center, #243247, #141928)';
const map = new Map({ container, map: { type: 'simple' } });
await map.ready;
map.fitBounds(
  [
    [-122, -73],
    [122, 73],
  ],
  { padding: 36 },
);

await map.addLayer({
  id: 'floor',
  type: 'polygon',
  data: floor,
  getFillColor: { field: 'color' },
});

const labels = floor.features
  .filter(({ properties }) => properties.label)
  .map((room) => {
    const ring = room.geometry.coordinates[0].slice(0, -1);
    const center = ring.reduce(
      ([x, y], [a, b]) => [x + a / ring.length, y + b / ring.length],
      [0, 0],
    );
    return { ...room, geometry: { type: 'Point', coordinates: center } };
  });

await map.addLayer({
  id: 'labels',
  type: 'text',
  data: { type: 'FeatureCollection', features: labels },
  getText: { field: 'label' },
  getColor: '#ffffff',
  outlineColor: '#253648',
  getSize: 13,
});

await map.addComponent({ id: 'scale', type: 'scale', position: 'bottom-left', offsetX: 12, offsetY: -12 });
