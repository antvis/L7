import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Adapted from MapLibre GL JS Clusters: https://maplibre.org/maplibre-gl-js/docs/examples/create-and-style-clusters/

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-151, 62],
      zoom: 3.75,
      renderWorldCopies: false,
      maxBounds: [[-175, 47], [-125, 73]],
      minZoom: 3,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

await map.addLayer({
  id: 'cluster',
  type: 'cluster',
  // USGS snapshot of M2.5+ earthquakes with location, depth, and magnitude.
  data: 'https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr',
  clusterRadiusPixels: 34,
  radius: ({ properties }) => (properties.isCluster ? 6 + Math.sqrt(properties.pointCount) : 3),
  fill: ({ properties }) => (properties.isCluster ? '#85e6bd' : '#ffcf7d'),

  onClick: ({ x, y, properties }) => {
    const coordinates = map.unproject([x / devicePixelRatio, y / devicePixelRatio]);
    if (!coordinates) return;
    const content = properties.isCluster
      ? `${properties.pointCount} earthquakes`
      : `Magnitude ${properties.magnitude}`;
    void map.updateComponent('count', { coordinates, content, visible: true });
  },
});

await map.addComponent({
  id: 'count',
  type: 'popup',
  coordinates: [-152, 62],
  content: '',
  visible: false,
});
