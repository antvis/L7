import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-98, 39],
      zoom: 2.85,
      renderWorldCopies: false,
      maxBounds: [[-166, 7], [-41, 73]],
      minZoom: 1.8,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/positron',
    }),
});

await map.addLayer({
  id: 'lakes',
  type: 'polygon',
  // HydroLAKES polygons for the 3,000 largest lakes, with area in km².
  data: 'https://mdn.alipayobjects.com/afts/file/xIEoQJfoxOsAAAAAgNAAAAgAetugAQFr',
  fill: '#66b0c8',
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'right-top',
  offsetX: -14,
  offsetY: 14,
  buttons: [['zoom-in', 'zoom-out'], ['reset-view']],
});
