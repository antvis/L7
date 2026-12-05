import { Map } from '@antv/l7';

// Adapted from MapLibre GL JS Clusters: https://maplibre.org/maplibre-gl-js/docs/examples/create-and-style-clusters/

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
  id: 'cluster',
  type: 'cluster',
  data: '/example-data/airports.geojson',
  clusterRadiusPixels: 34,
  getRadius: ({ properties }) => (properties.isCluster ? 6 + Math.sqrt(properties.pointCount) : 3),
  getFillColor: ({ properties }) => (properties.isCluster ? '#85e6bd' : '#ffcf7d'),
});
