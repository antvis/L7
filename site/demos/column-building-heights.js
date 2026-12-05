import { Map } from '@antv/l7';

// Adapted from deck.gl ColumnLayer: https://deck.gl/docs/api-reference/layers/column-layer

const rows = await fetch('/example-data/nyc-building-centers.json').then((response) =>
  response.json(),
);
const features = rows.map(({ longitude, latitude, height }) => ({
  type: 'Feature',
  geometry: { type: 'Point', coordinates: [longitude, latitude] },
  properties: { height },
}));

const map = new Map({
  container: 'map',
  map: {
    type: 'none',
    center: [-74.005, 40.714],
    zoom: 13.15,
    pitch: 54,
    bearing: -22,
    wrapLongitude: false,
  },
});

await map.addLayer({
  id: 'column',
  type: 'column',
  data: { type: 'FeatureCollection', features },
  getElevation: { field: 'height' },
  getRadius: 12,
  getFillColor: { field: 'height', scale: { type: 'linear', range: ['#2d769e', '#a4f5dc'] } },
});
