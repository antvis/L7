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
  // NGA World Port Index points with port names, ranks, and types.
  data: 'https://mdn.alipayobjects.com/afts/file/5HHhSb9glyoAAAAAZ0AAAAgAetugAQFr',
  radius: 6,
  fill: '#ffc981',
});

await map.addLayer({
  id: 'mask',
  type: 'mask',
  // HydroLAKES polygons for the 3,000 largest lakes, with area in km².
  data: 'https://mdn.alipayobjects.com/afts/file/xIEoQJfoxOsAAAAAgNAAAAgAetugAQFr',
  targetLayerIds: ['point'],
  clipMode: 'outside',
});
