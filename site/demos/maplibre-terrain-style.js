import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// OpenFreeMap styles: https://openfreemap.org/quick_start/
const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-93, 43],
      zoom: 3.6,
      maxBounds: [[-166, 7], [-41, 73]],
      minZoom: 1.8,
      maxPitch: 0,
      renderWorldCopies: false,
      style: 'https://tiles.openfreemap.org/styles/positron',
    }),
});

await map.addLayer({
  id: 'cities',
  type: 'point',
  // GeoNames city locations with names, population counts, and capital flags.
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  radius: 3.4,
  fill: '#254b61',
});
