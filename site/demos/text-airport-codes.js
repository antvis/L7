import { Map } from '@antv/l7';

const data = await fetch('/example-data/airports.geojson').then((response) => response.json());

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [-1, 49], zoom: 4.6, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#becfbc',
});

await map.addLayer({
  id: 'text',
  type: 'text',
  data: {
    ...data,
    features: data.features.filter(
      ({ properties }) => properties.code && properties.kind === 'Major airport',
    ),
  },
  getText: { field: 'code' },
  getSize: 14,
  getColor: '#243d53',
  outlineColor: '#eff5ec',
});
