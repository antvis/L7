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

// GeoNames city coordinates and population counts in CSV format.
const csv = await fetch('https://mdn.alipayobjects.com/afts/file/AbpYSYAfFcIAAAAAbqAAAAgAetugAQFr').then((response) => response.text());
const features = csv
  .trim()
  .split('\n')
  .slice(1)
  .map((row) => {
    const [longitude, latitude, population] = row.split(',').map(Number);
    return {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [longitude, latitude] },
      properties: { population },
    };
  });

await map.addLayer({
  id: 'point',
  type: 'point',
  data: { type: 'FeatureCollection', features },
  radius: { field: 'population', scale: { type: 'sqrt', range: [2, 13] } },
  fill: '#ffd880',
  opacity: 0.82,
});
