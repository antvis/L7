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
      style: 'https://tiles.openfreemap.org/styles/liberty',
    }),
});

await map.addLayer({
  id: 'polygon',
  type: 'polygon',
  opacity: 0.76,
  data: '/example-data/countries.geojson',
  getFillColor: {
    field: 'continent',
    scale: {
      type: 'ordinal',
      domain: ['Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania'],
      range: ['#daa16a', '#cf8098', '#a590d5', '#72a8cd', '#67b4a1', '#c3ca88'],
      unknown: '#566478',
    },
  },
});
