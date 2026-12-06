import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'globe', center: [12, 20], zoom: 0.22 },
});

const land = '/world-land.geojson';
await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: land,
  getFillColor: '#277c76',
});

const meridians = Array.from({ length: 12 }, (_, line) =>
  Array.from({ length: 37 }, (_, step) => [line * 30 - 180, step * 5 - 90]),
);
const parallels = Array.from({ length: 7 }, (_, line) =>
  Array.from({ length: 73 }, (_, step) => [step * 5 - 180, line * 25 - 75]),
);

await map.addLayer({
  id: 'graticule',
  type: 'line',
  data: {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        geometry: { type: 'MultiLineString', coordinates: [...meridians, ...parallels] },
      },
    ],
  },
  getColor: '#b4e7f1',
  opacity: 0.28,
});

await map.addComponent({
  id: 'navigation',
  type: 'control',
  position: 'bottom-right',
  offsetX: -16,
  offsetY: -16,
});
