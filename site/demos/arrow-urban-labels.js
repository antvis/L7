import { Map, tableFromGeoJSON } from '@antv/l7';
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

// GeoNames city locations with names, population counts, and capital flags.
const data = await fetch('https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr').then((response) => response.json());

const table = tableFromGeoJSON({
  ...data,
  features: data.features.filter(({ properties }) => properties.population > 2_800_000),
});

await map.addLayer({
  id: 'text',
  type: 'text',
  data: table,
  text: { field: 'name' },
  fontSize: 15,
  fill: '#f7e7b7',
  haloColor: '#1d2e45',
});
