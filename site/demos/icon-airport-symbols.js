import { Map } from '@antv/l7';

// Adapted from deck.gl IconLayer: https://deck.gl/docs/api-reference/layers/icon-layer

const data = await fetch('/example-data/airports.geojson').then((response) => response.json());

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [14, 48], zoom: 3.05, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#243950',
});

await map.addLayer({
  id: 'icon',
  type: 'icon',
  data: {
    ...data,
    features: data.features.filter(({ properties }) => properties.kind === 'Major airport'),
  },
  iconUrl: '/example-data/airport-icon.png',
  getSize: 19,
  getColor: '#a8f6e7',
});
