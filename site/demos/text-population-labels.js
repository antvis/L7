import { Map } from '@antv/l7';

// Adapted from deck.gl TextLayer: https://deck.gl/docs/api-reference/layers/text-layer

const data = await fetch('/example-data/cities.geojson').then((response) => response.json());

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [113, 30], zoom: 2.65, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#35554c',
});

await map.addLayer({
  id: 'text',
  type: 'text',
  data: {
    ...data,
    features: data.features.filter(({ properties }) => properties.population > 3_800_000),
  },
  getText: { field: 'name' },
  getSize: { field: 'population', scale: { type: 'sqrt', range: [12, 22] } },
  getColor: '#cceea5',
  outlineColor: '#1d322a',
  fontWeight: 'bold',
});
