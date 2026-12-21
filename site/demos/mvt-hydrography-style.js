import { Map } from '@antv/l7';

// OpenFreeMap MVT tiles built from OpenStreetMap data.
const tiles = 'https://tiles.openfreemap.org/planet/latest/{z}/{x}/{y}.pbf';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [19, 43],
      zoom: 4.4,
      viewMode: '2D',
      zooms: [4, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'mvt',
  type: 'mvt',
  data: tiles,
  maxTileZoom: 14,
  sourceLayer: ['waterway', 'water'],
  filter: (properties, sourceLayer) => sourceLayer === 'waterway' || properties.class === 'lake',
  lineStrokeWidth: 2.8,
  lineStroke: '#67d1e2',
  polygonFill: '#499bbf',
});
