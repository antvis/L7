import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// OurAirports point data with airport names, codes, and categories.
const data = await fetch('https://mdn.alipayobjects.com/afts/file/Bf0PTbEDb7EAAAAAgBAAAAgAetugAQFr').then((response) => response.json());
for (const feature of data.features) {
  if (!feature.properties.code) delete feature.properties.code;
}

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [10, 48],
      zoom: 4.5,
      renderWorldCopies: false,
      maxBounds: [[-28, 27], [42, 72]],
      minZoom: 2,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

await map.addLayer({
  id: 'text',
  type: 'text',
  data: {
    ...data,
    features: data.features.filter(({ properties }) => properties.kind === 'Major airport'),
  },
  text: { field: 'code', fallback: '—' },
  fontSize: 13,
  fill: '#a5eadb',
  haloColor: '#1a3038',
});
