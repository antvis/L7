import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Adapted from OpenLayers Scale line: https://openlayers.org/en/latest/examples/scale-line.html

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-85, 45],
      zoom: 4.35,
      renderWorldCopies: false,
      maxBounds: [[-114, 27], [-54, 65]],
      minZoom: 2.5,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

await map.addLayer({
  id: 'polygon',
  type: 'polygon',
  // HydroLAKES polygons for the 3,000 largest lakes, with area in km².
  data: 'https://mdn.alipayobjects.com/afts/file/xIEoQJfoxOsAAAAAgNAAAAgAetugAQFr',
  fill: '#75c3e2',
});

await map.addComponent({
  id: 'scale',
  type: 'scale',
  position: 'bottom-left',
  offsetX: 16,
  offsetY: -16,
  maxWidth: 140,
  unit: 'metric',
});
