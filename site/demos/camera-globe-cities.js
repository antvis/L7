import { Map } from '@antv/l7';

// Adapted from deck.gl GlobeView example: https://deck.gl/docs/api-reference/core/globe-view

const map = new Map({
  container: 'map',
  map: { type: 'globe', center: [10, 30], zoom: -0.05 },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#246968',
});

const data = await fetch('/example-data/cities.geojson').then((response) => response.json());

await map.addLayer({
  id: 'point',
  type: 'point',
  data: { ...data, features: data.features.filter(({ properties }) => properties.capital) },
  getRadius: 4,
  getFillColor: '#ffd186',
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: ['zoom-in', 'zoom-out', 'reset-view'],
});
