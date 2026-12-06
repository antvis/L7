import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-85, 45],
      zoom: 4.45,
      renderWorldCopies: false,
      style: 'https://tiles.openfreemap.org/styles/positron',
    }),
});

await map.addLayer({
  id: 'polygon',
  type: 'polygon',
  data: '/example-data/lakes.geojson',
  getFillColor: '#3287b6',
});
