import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [3, 53.4],
      zoom: 4.5,
      renderWorldCopies: false,
      maxBounds: [[-28, 27], [42, 72]],
      minZoom: 2,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/liberty',
    }),
});

const data = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [4.48, 51.91] },
      properties: { name: 'Rotterdam' },
    },
    {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [9.97, 53.54] },
      properties: { name: 'Hamburg' },
    },
    {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [-0.32, 53.73] },
      properties: { name: 'Hull' },
    },
  ],
};

await map.addLayer({
  id: 'point',
  type: 'point',
  data,
  getRadius: 10,
  getFillColor: '#f4b970',
});

await map.addComponent({
  id: 'note',
  type: 'popup',
  coordinates: [4.48, 51.91],
  content: 'Rotterdam',
  closeButton: false,
  offsetY: -14,
});
