import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [6, 24],
      zoom: 0.8,
      renderWorldCopies: false,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

await map.addLayer({
  id: 'polygon',
  type: 'polygon',
  opacity: 0.76,
  data: '/example-data/countries.geojson',
  getFillColor: {
    field: 'gdp',
    scale: {
      type: 'quantize',
      domain: [0, 2_000_000],
      range: ['#39486a', '#537da4', '#6eb8b5', '#bae3a1'],
    },
  },
});
