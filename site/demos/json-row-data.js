import { Map } from '@antv/l7';

// Adapted from deck.gl Trips data: https://github.com/visgl/deck.gl-data/tree/master/examples/trips

const map = new Map({
  container: 'map',
  map: {
    type: 'none',
    center: [-74.006, 40.711],
    zoom: 13.0,
    pitch: 50,
    bearing: -30,
    wrapLongitude: false,
  },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#263d51',
});

const rows = await fetch('/example-data/nyc-building-centers.json').then((response) =>
  response.json(),
);
const data = {
  type: 'FeatureCollection',
  features: rows.map(({ longitude, latitude, height }) => ({
    type: 'Feature',
    geometry: { type: 'Point', coordinates: [longitude, latitude] },
    properties: { height },
  })),
};

await map.addLayer({
  id: 'column',
  type: 'column',
  data,
  getElevation: { field: 'height' },
  getRadius: 16,
  getFillColor: '#71c9ed',
});
