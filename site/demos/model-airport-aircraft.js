import { Map } from '@antv/l7';
import '@antv/l7/loaders/model';
import { Map as MapLibreMap } from 'maplibre-gl';

// Adapted from deck.gl ScenegraphLayer: https://deck.gl/docs/api-reference/mesh-layers/scenegraph-layer. Boeing 747 by manilov.ap, CC BY 4.0.

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-122.38, 37.615],
      zoom: 13.6,
      pitch: 46,
      bearing: 18,
      renderWorldCopies: false,
      maxBounds: [[-128, 33], [-116, 43]],
      minZoom: 6,
      maxPitch: 46,
      style: 'https://tiles.openfreemap.org/styles/liberty',
    }),
});

await map.addLayer({
  id: 'model',
  type: 'model',
  data: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/airplane.glb',
  coordinates: [-122.38, 37.615, 32],
  scale: 32,
  rotation: [0, 0, 30],
});
