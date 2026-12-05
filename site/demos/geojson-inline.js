import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [3, 53.4], zoom: 4.5, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#263d51',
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
