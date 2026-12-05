import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: {
    type: 'none',
    center: [6.85, 45.83],
    zoom: 9.0,
    pitch: 51,
    bearing: 12,
    wrapLongitude: false,
  },
});

await map.addLayer({
  id: 'point-cloud',
  type: 'point-cloud',
  data: '/example-data/alps-cloud.ply',
  coordinates: [6.85547, 45.82826],
  pointSize: 3.8,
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
