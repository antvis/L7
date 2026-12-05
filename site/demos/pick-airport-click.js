import { Map } from '@antv/l7';

// Adapted from MapLibre GL JS Popup on click: https://maplibre.org/maplibre-gl-js/docs/examples/display-a-popup-on-click/

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [14, 48], zoom: 3.05, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#355256',
});

await map.addComponent({
  id: 'details',
  type: 'popup',
  coordinates: [0, 0],
  content: '',
  visible: false,
  offsetY: -12,
});

const data = await fetch('/example-data/airports.geojson').then((response) => response.json());

await map.addLayer({
  id: 'point',
  type: 'point',
  data: {
    ...data,
    features: data.features.filter(({ properties }) => properties.kind === 'Major airport'),
  },
  getRadius: 7,
  getFillColor: '#ffd08b',
  onClick: ({ x, y, properties }) => {
    const coordinates = map.unproject([x / devicePixelRatio, y / devicePixelRatio]);
    if (!coordinates) return;
    const content = properties.code ? `${properties.name} · ${properties.code}` : properties.name;
    void map.updateComponent('details', { coordinates, content, visible: true });
  },
});
