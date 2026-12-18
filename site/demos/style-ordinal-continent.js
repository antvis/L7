import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-39, 17],
      zoom: 0.8,
      renderWorldCopies: false,
      maxBounds: [[-130, -53], [23, 71]],
      minZoom: 1.2,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/liberty',
    }),
});

await map.addLayer({
  id: 'polygon',
  type: 'polygon',
  opacity: 0.76,
  // Natural Earth country boundaries and selected attributes.
  data: 'https://mdn.alipayobjects.com/afts/file/y0GdSrsXC9sAAAAAUAAAAAgAetugAQFr',
  fill: {
    field: 'continent',
    scale: {
      type: 'ordinal',
      domain: ['Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania'],
      range: ['#daa16a', '#cf8098', '#a590d5', '#72a8cd', '#67b4a1', '#c3ca88'],
      unknown: '#566478',
    },
  },
});
