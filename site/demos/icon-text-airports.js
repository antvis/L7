import { Map } from '@antv/l7';

const airports = await fetch('/example-data/airports.geojson').then((response) => response.json());
const data = {
  type: 'FeatureCollection',
  features: airports.features.filter(({ geometry: { coordinates: [longitude, latitude] }, properties }) =>
    properties.code && longitude > -15 && longitude < 30 && latitude > 36 && latitude < 61)
    .map((feature) => ({ ...feature, id: feature.properties.code })),
};

const container = document.querySelector('#map');
container.style.background = '#e8f0f5';
const map = new Map({
  container,
  map: { type: 'none', center: [8, 49], zoom: 4.5, wrapLongitude: false },
});
await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/example-data/countries.geojson',
  getFillColor: '#f8f9f4',
  getStrokeColor: '#b8c9ce',
  getStrokeWidth: 1,
});

const selection = document.createElement('output');
selection.style.cssText = 'position:absolute;left:12px;bottom:12px;padding:7px 10px;background:white;color:#1a3d53;border-radius:4px;font:13px sans-serif;pointer-events:none';
selection.hidden = true;
container.append(selection);

const symbols = {
  data,
  collisionGroup: 'airports',
  getPriority: ({ properties }) => properties.kind === 'Major airport' ? 1 : 0,
  pickable: true,
  onClick: ({ properties }) => {
    selection.textContent = `${properties.code} · ${properties.name}`;
    selection.hidden = false;
  },
};
await map.addLayer({
  ...symbols,
  id: 'airport-icons',
  type: 'icon',
  iconUrl: '/example-data/airport-icon.png',
  getSize: ({ properties }) => properties.kind === 'Major airport' ? 16 : 10,
  getColor: '#1d5d79',
});
await map.addLayer({
  ...symbols,
  id: 'airport-codes',
  type: 'text',
  getText: { field: 'code' },
  getSize: 12,
  fontWeight: 'bold',
  getColor: '#1a3d53',
  outlineColor: '#ffffff',
  getAnchor: [0, 0.5],
  getOffset: ({ properties }) => [properties.kind === 'Major airport' ? 11 : 7, 0],
  anchorCandidates: [[0, 1], [0, 0]],
});
