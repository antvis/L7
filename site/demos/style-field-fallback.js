import { Map } from '@antv/l7';

const data = await fetch('/example-data/airports.geojson').then((response) => response.json());
for (const feature of data.features) {
  if (!feature.properties.code) delete feature.properties.code;
}

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [10, 48], zoom: 4.5, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#243950',
});

await map.addLayer({
  id: 'text',
  type: 'text',
  data: {
    ...data,
    features: data.features.filter(({ properties }) => properties.kind === 'Major airport'),
  },
  getText: { field: 'code', fallback: '—' },
  getSize: 13,
  getColor: '#a5eadb',
  outlineColor: '#1a3038',
});
