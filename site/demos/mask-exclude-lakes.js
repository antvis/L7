import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-87, 46],
      zoom: 4.1,
      renderWorldCopies: false,
      maxBounds: [[-114, 27], [-54, 65]],
      minZoom: 2.5,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  data: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/ports.geojson',
  radius: 6,
  fill: '#ffc981',
});

await map.addLayer({
  id: 'mask',
  type: 'mask',
  data: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/lakes.geojson',
  targetLayerIds: ['point'],
  clipMode: 'outside',
});
