import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Adapted from deck.gl Trips data: https://github.com/visgl/deck.gl-data/tree/master/examples/trips

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-74.006, 40.711],
      zoom: 13.0,
      pitch: 50,
      bearing: -30,
      renderWorldCopies: false,
      maxBounds: [[-82, 32], [-65, 49]],
      minZoom: 6,
      maxPitch: 50,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

// Manhattan building footprint centers with heights from Overture Maps.
const rows = await fetch('https://mdn.alipayobjects.com/afts/file/EzVlSqBT30sAAAAAZ6AAAAgAetugAQFr').then((response) =>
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
  elevation: { field: 'height' },
  radius: 16,
  fill: '#71c9ed',
});
