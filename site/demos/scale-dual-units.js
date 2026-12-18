import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-123, 37.9],
      zoom: 6.9,
      renderWorldCopies: false,
      maxBounds: [[-128, 33], [-116, 43]],
      minZoom: 5,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  // NGA World Port Index points with port names, ranks, and types.
  data: 'https://mdn.alipayobjects.com/afts/file/5HHhSb9glyoAAAAAZ0AAAAgAetugAQFr',
  radius: 5,
  fill: '#f1c480',
});

await map.addComponent({
  id: 'metric',
  type: 'scale',
  position: 'bottom-left',
  offsetX: 16,
  offsetY: -16,
  unit: 'metric',
});

await map.addComponent({
  id: 'imperial',
  type: 'scale',
  position: 'bottom-right',
  offsetX: -16,
  offsetY: -38,
  unit: 'imperial',
});
