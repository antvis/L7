import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [12, 49],
      zoom: 4.35,
      renderWorldCopies: false,
      maxBounds: [[-28, 27], [42, 72]],
      minZoom: 2,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

await map.addLayer({
  id: 'icon',
  type: 'icon',
  data: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/airports.geojson',
  iconAtlasUrl: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/transport-icons.png',
  iconMapping: {
    'Major airport': { x: 0, y: 0, width: 64, height: 64 },
    'Regional airport': { x: 64, y: 0, width: 64, height: 64 },
  },
  iconKey: { field: 'kind' },
  height: ({ properties }) => (properties.kind === 'Major airport' ? 20 : 10),
  tint: ({ properties }) => (properties.kind === 'Major airport' ? '#ffd293' : '#9bdbc8'),
  rotation: ({ properties }) => (properties.kind === 'Major airport' ? 30 : 0),
});
