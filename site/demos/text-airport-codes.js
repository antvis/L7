import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// OurAirports point data with airport names, codes, and categories.
const data = await fetch('https://mdn.alipayobjects.com/afts/file/Bf0PTbEDb7EAAAAAgBAAAAgAetugAQFr').then((response) => response.json());
const majorAirports = {
  ...data,
  features: data.features.filter(
    ({ properties }) => properties.code && properties.kind === 'Major airport',
  ),
};

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-1, 49],
      zoom: 4.6,
      renderWorldCopies: false,
      maxBounds: [[-28, 27], [42, 72]],
      minZoom: 2,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/positron',
    }),
});

await map.addLayer({
  id: 'airports',
  type: 'point',
  data: majorAirports,
  radius: 2.5,
  fill: '#243d53',
});
await map.addLayer({
  id: 'text',
  type: 'text',
  data: majorAirports,
  text: { field: 'code' },
  fontSize: 14,
  fill: '#243d53',
  anchor: [0, 0.5],
  offset: [6, 0],
  haloColor: '#eff5ec',
});
