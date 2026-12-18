import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [168, -41],
      zoom: 4.6,
      renderWorldCopies: false,
      maxBounds: [[148, -54], [180, -29]],
      minZoom: 3,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/positron',
    }),
});

// Natural Earth country boundaries and selected attributes.
const data = await fetch('https://mdn.alipayobjects.com/afts/file/y0GdSrsXC9sAAAAAUAAAAAgAetugAQFr').then((response) => response.json());

const islands = {
  ...data,
  features: data.features.filter(({ geometry }) => geometry.coordinates.length > 1),
};

await map.addLayer({
  id: 'polygon',
  type: 'polygon',
  opacity: 0.76,
  data: islands,
  fill: '#4bb8a7',
});
