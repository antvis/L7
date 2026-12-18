import { Map } from '@antv/l7';
import '@antv/l7/loaders/point-cloud';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [6.85, 45.83],
      zoom: 9.0,
      pitch: 51,
      bearing: 12,
      renderWorldCopies: false,
      maxBounds: [[-5, 36], [23, 54]],
      minZoom: 6,
      maxPitch: 51,
      style: 'https://tiles.openfreemap.org/styles/liberty',
    }),
});

await map.addLayer({
  id: 'point-cloud',
  type: 'point-cloud',
  // Colored point cloud sampled from Alpine elevation and hillshade data.
  data: 'https://mdn.alipayobjects.com/afts/file/jdYHRrJadRIAAAAARTAAAAgAetugAQFr',
  coordinates: [6.85547, 45.82826],
  pointDiameter: 3.8,
  lod: true,
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    { id: 'near', label: 'Near view', icon: 'Near', onClick: ({ map }) => map.setZoom(9.35) },
    { id: 'far', label: 'Far view', icon: 'Far', onClick: ({ map }) => map.setZoom(6.5) },
  ],
});
