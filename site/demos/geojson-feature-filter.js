import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [6, 24],
      zoom: 0.8,
      renderWorldCopies: false,
      maxBounds: [[-83, -53], [32, 69]],
      minZoom: 1.5,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

// GeoNames city locations with names, population counts, and capital flags.
const data = await fetch('https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr').then((response) => response.json());

const largeCities = {
  ...data,
  features: data.features.filter(({ properties }) => properties.population > 5_000_000),
};

await map.addLayer({
  id: 'point',
  type: 'point',
  data: largeCities,
  radius: 6,
  fill: '#ff9c6b',
});
