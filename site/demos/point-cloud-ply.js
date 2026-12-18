import { Map } from '@antv/l7';
import '@antv/l7/loaders/point-cloud';
import { Map as MapLibreMap } from 'maplibre-gl';

// Adapted from deck.gl Point cloud: https://deck.gl/docs/api-reference/layers/point-cloud-layer

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [6.85, 45.83],
      zoom: 8.7,
      pitch: 52,
      bearing: -22,
      renderWorldCopies: false,
      maxBounds: [[-5, 36], [23, 54]],
      minZoom: 6,
      maxPitch: 52,
      style: 'https://tiles.openfreemap.org/styles/liberty',
    }),
});

await map.addLayer({
  id: 'point-cloud',
  type: 'point-cloud',
  // Colored point cloud sampled from Alpine elevation and hillshade data.
  data: 'https://mdn.alipayobjects.com/afts/file/jdYHRrJadRIAAAAARTAAAAgAetugAQFr',
  coordinates: [6.85547, 45.82826],
  pointDiameter: 3,
});
