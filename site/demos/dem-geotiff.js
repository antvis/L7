import { Map } from '@antv/l7';
import '@antv/l7/loaders/cog';
import { Map as MapLibreMap } from 'maplibre-gl';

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
      style: 'https://tiles.openfreemap.org/styles/positron',
    }),
});

await map.addLayer({
  id: 'terrain',
  type: 'terrain',
  data: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/alps-dem.tif',
  image: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/alps-relief.png',
  elevationScale: 1.6,
});
