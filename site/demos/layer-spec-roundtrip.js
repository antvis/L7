import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [14, 48], zoom: 3.05, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#263d51',
});

const config = {
  id: 'airports',
  type: 'point',
  getFillColor: {
    field: 'kind',
    scale: {
      type: 'ordinal',
      domain: ['Major airport', 'Regional airport'],
      range: ['#ffbf69', '#63e7e2'],
    },
  },
  getRadius: {
    field: 'kind',
    scale: { type: 'ordinal', domain: ['Major airport', 'Regional airport'], range: [7, 3] },
  },
};
const restored = JSON.parse(JSON.stringify(config));

await map.addLayer({ ...restored, data: '/example-data/airports.geojson' });
