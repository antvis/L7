import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-87, 46],
      zoom: 4.1,
      renderWorldCopies: false,
      maxBounds: [[-114, 27], [-54, 65]],
      minZoom: 2.5,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  data: '/example-data/ports.geojson',
  getRadius: 6,
  getFillColor: '#ffc981',
});

await map.addLayer({
  id: 'mask',
  type: 'mask',
  data: '/example-data/lakes.geojson',
  targetIds: ['point'],
  clipMode: 'outside',
});
