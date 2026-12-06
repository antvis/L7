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
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  data: '/example-data/airports.geojson',
  getRadius: ({ properties }) => (properties.kind === 'Major airport' ? 6 : 2.5),
  getFillColor: ({ properties }) => (properties.kind === 'Major airport' ? '#ffd785' : '#66a8bc'),
  opacity: 0.85,
});
