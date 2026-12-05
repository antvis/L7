import { Map } from '@antv/l7';

// This small Natural Earth tileset contains the z=0 world tile.
const tiles = '/example-data/world.pbf' + '#{z}/{x}/{y}';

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
  id: 'mvt',
  type: 'mvt',
  data: tiles,
  maxZoom: 0,
  sourceLayer: 'cities',
  getPointRadius: 6,
  getPointColor: '#f6c997',
  onClick: ({ x, y, properties }) => {
    const coordinates = map.unproject([x / devicePixelRatio, y / devicePixelRatio]);
    if (coordinates)
      void map.updateComponent('city', { coordinates, content: properties.name, visible: true });
  },
});

await map.addComponent({
  id: 'city',
  type: 'popup',
  coordinates: [14, 48],
  content: '',
  visible: false,
});
