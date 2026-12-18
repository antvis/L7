import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// GeoNames city locations with names, population counts, and capital flags.
const data = await fetch('https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr').then((response) => response.json());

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
      style: 'https://tiles.openfreemap.org/styles/fiord',
    }),
});

await map.addLayer({
  id: 'text',
  type: 'text',
  data: { ...data, features: data.features.filter(({ properties }) => properties.capital) },
  text: { field: 'name' },
  fontSize: 13,
  fill: '#f9dbaf',
  haloColor: '#233346',
});
