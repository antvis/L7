import { Map } from '@antv/l7';

// Adapted from deck.gl MaskExtension: https://deck.gl/docs/api-reference/extensions/mask-extension

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [-122, 39], zoom: 4.1, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#243950',
});

await map.addLayer({
  id: 'point',
  type: 'point',
  data: '/example-data/earthquakes.geojson',
  getRadius: {
    field: 'magnitude',
    scale: { type: 'sqrt', domain: [0, 7], range: [1.8, 14], clamp: true },
  },
  getFillColor: '#f7aa70',
  opacity: 0.72,
});

const states = await fetch('/example-data/us-states.geojson').then((response) => response.json());

await map.addLayer({
  id: 'mask',
  type: 'mask',
  data: {
    ...states,
    features: states.features.filter(({ properties }) => properties.name === 'California'),
  },
  targetIds: ['point'],
  clipMode: 'inside',
});
