import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [179, -17],
      zoom: 2.3,
      renderWorldCopies: true,
      maxBounds: [[150, -56], [211, 25]],
      minZoom: 2.3,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/liberty',
    }),
});

const data = await fetch('/example-data/cities.geojson').then((response) => response.json());

await map.addLayer({
  id: 'point',
  type: 'point',
  data,
  getRadius: 7,
  getFillColor: '#b03d52',
});

await map.addComponent({
  id: 'note',
  type: 'popup',
  coordinates: [178.44, -18.14],
  content: 'Suva',
  closeButton: false,
  offsetY: -14,
});
