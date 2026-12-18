import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Adapted from deck.gl ColumnLayer: https://deck.gl/docs/api-reference/layers/column-layer

// Manhattan building footprint centers with heights from Overture Maps.
const rows = await fetch('https://mdn.alipayobjects.com/afts/file/EzVlSqBT30sAAAAAZ6AAAAgAetugAQFr').then((response) =>
  response.json(),
);
const features = rows.map(({ longitude, latitude, height }) => ({
  type: 'Feature',
  geometry: { type: 'Point', coordinates: [longitude, latitude] },
  properties: { height },
}));

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-74.005, 40.714],
      zoom: 13.15,
      pitch: 54,
      bearing: -22,
      renderWorldCopies: false,
      maxBounds: [[-82, 32], [-65, 49]],
      minZoom: 6,
      maxPitch: 54,
      style: 'https://tiles.openfreemap.org/styles/fiord',
    }),
});

await map.addLayer({
  id: 'column',
  type: 'column',
  data: { type: 'FeatureCollection', features },
  elevation: { field: 'height' },
  radius: 12,
  fill: { field: 'height', scale: { type: 'linear', range: ['#2d769e', '#a4f5dc'] } },
});
