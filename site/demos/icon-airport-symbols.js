import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Adapted from deck.gl IconLayer: https://deck.gl/docs/api-reference/layers/icon-layer

// OurAirports point data with airport names, codes, and categories.
const data = await fetch('https://mdn.alipayobjects.com/afts/file/Bf0PTbEDb7EAAAAAgBAAAAgAetugAQFr').then((response) => response.json());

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

await map.addLayer({
  id: 'icon',
  type: 'icon',
  data: {
    ...data,
    features: data.features.filter(({ properties }) => properties.kind === 'Major airport'),
  },
  // PNG icon used to mark airport locations.
  iconUrl: 'https://mdn.alipayobjects.com/afts/file/851KRKe-GSkAAAAAGWAAAAgAetugAQFr',
  height: 19,
  tint: '#a8f6e7',
});
