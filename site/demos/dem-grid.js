import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [6.85, 45.83],
      zoom: 8.7,
      pitch: 52,
      bearing: -22,
      renderWorldCopies: false,
      maxBounds: [[-5, 36], [23, 54]],
      minZoom: 6,
      maxPitch: 52,
      style: 'https://tiles.openfreemap.org/styles/liberty',
    }),
});

const terrain = await fetch('/example-data/alps-dem.json').then((response) => response.json());

await map.addLayer({
  id: 'terrain',
  type: 'terrain',
  data: terrain,
  color: '#99c5bd',
  elevationScale: 1.6,
});
