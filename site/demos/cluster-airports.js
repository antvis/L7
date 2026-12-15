import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Adapted from MapLibre GL JS Clusters: https://maplibre.org/maplibre-gl-js/docs/examples/create-and-style-clusters/

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [14, 48],
      zoom: 3.05,
      renderWorldCopies: false,
      maxBounds: [[-28, 27], [42, 72]],
      minZoom: 2,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

await map.addLayer({
  id: 'cluster',
  type: 'cluster',
  data: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/airports.geojson',
  clusterRadiusPixels: 34,
  radius: ({ properties }) => (properties.isCluster ? 6 + Math.sqrt(properties.pointCount) : 3),
  fill: ({ properties }) => (properties.isCluster ? '#85e6bd' : '#ffcf7d'),
});
