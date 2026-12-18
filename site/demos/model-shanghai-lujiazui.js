import { Map } from '@antv/l7';
import '@antv/l7/loaders/model';
import { Map as MapLibreMap } from 'maplibre-gl';

// "City- Shanghai-Sandboxie" by Michael Zhang (https://sketchfab.com/beyond.zht),
// licensed under CC-BY-4.0.
// https://sketchfab.com/3d-models/city-shanghai-sandboxie-3eab4438b9b34ceeaa35367429732970
// Georeferenced against Lujiazui landmarks (Oriental Pearl Tower, Shanghai Tower):
// 1 model unit ≈ 1925 m after node transforms; model +Z points south, yaw 21.64°.

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [121.5053, 31.2388],
      zoom: 14.8,
      pitch: 62,
      bearing: -35,
      renderWorldCopies: false,
      maxBounds: [[121.2, 31.0], [121.9, 31.5]],
      minZoom: 12,
      maxPitch: 70,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

await map.addLayer({
  id: 'shanghai-lujiazui',
  type: 'model',
  // GLB model of the Lujiazui skyline in Shanghai.
  data: 'https://mdn.alipayobjects.com/afts/file/JHl2RIDpDecAAAAAgEAAAAgAetugAQFr',
  coordinates: [121.53191, 31.22888],
  scale: 1925,
  rotation: [0, 21.64, 0],
});
