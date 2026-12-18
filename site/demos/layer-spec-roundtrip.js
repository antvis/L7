import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [14, 48],
      zoom: 3.05,
      renderWorldCopies: false,
      maxBounds: [[-28, 27], [42, 72]],
      minZoom: 2,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

const config = {
  id: 'airports',
  type: 'point',
  fill: {
    field: 'kind',
    scale: {
      type: 'ordinal',
      domain: ['Major airport', 'Regional airport'],
      range: ['#ffbf69', '#63e7e2'],
    },
  },
  radius: {
    field: 'kind',
    scale: { type: 'ordinal', domain: ['Major airport', 'Regional airport'], range: [7, 3] },
  },
};
const restored = JSON.parse(JSON.stringify(config));

// OurAirports point data with airport names, codes, and categories.
await map.addLayer({ ...restored, data: 'https://mdn.alipayobjects.com/afts/file/Bf0PTbEDb7EAAAAAgBAAAAgAetugAQFr' });
