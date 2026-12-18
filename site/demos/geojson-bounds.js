import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [14, 48],
      zoom: 3.05,
      renderWorldCopies: false,
      maxBounds: [[-28, 27], [42, 72]],
      minZoom: 2,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/positron',
    }),
});

// NGA World Port Index points with port names, ranks, and types.
const data = await fetch('https://mdn.alipayobjects.com/afts/file/5HHhSb9glyoAAAAAZ0AAAAgAetugAQFr').then((response) => response.json());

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
  radius: 4,
  fill: '#087882',
});
