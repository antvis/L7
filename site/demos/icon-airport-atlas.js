import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [12, 49], zoom: 4.35, wrapLongitude: false },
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
  data: '/example-data/airports.geojson',
  iconAtlas: '/example-data/transport-icons.png',
  iconMapping: {
    'Major airport': { x: 0, y: 0, width: 64, height: 64 },
    'Regional airport': { x: 64, y: 0, width: 64, height: 64 },
  },
  getIcon: { field: 'kind' },
  getSize: ({ properties }) => (properties.kind === 'Major airport' ? 20 : 10),
  getColor: ({ properties }) => (properties.kind === 'Major airport' ? '#ffd293' : '#9bdbc8'),
});
