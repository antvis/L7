import { Map, tableFromGeoJSON } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Grid-aggregated 3D heatmap: NYC taxi trip tracks binned into square cells,
// with both color and column height driven by the per-cell trip count.

// Sampled NYC taxi routes from deck.gl with rebased timestamps.
const trips = await fetch('https://mdn.alipayobjects.com/afts/file/3Q6PQoaMyZcAAAAAXmAAAAgAetugAQFr').then((response) => response.json());
const points = trips.features.flatMap(({ geometry: { coordinates } }) =>
  coordinates.map(([longitude, latitude]) => ({
    type: 'Feature',
    geometry: { type: 'Point', coordinates: [longitude, latitude] },
  })),
);
const data = tableFromGeoJSON({ type: 'FeatureCollection', features: points });

const map = new Map({
  container: 'map',
  map: (container) => new MapLibreMap({
    container,
    center: [-73.985, 40.735],
    zoom: 12.4,
    pitch: 54,
    bearing: -22,
    renderWorldCopies: false,
    maxBounds: [[-74.06, 40.54], [-73.73, 40.95]],
    minZoom: 10,
    maxPitch: 54,
    style: 'https://tiles.openfreemap.org/styles/dark',
  }),
});

await map.addLayer({
  id: 'heatmap-grid-3d',
  type: 'column',
  data,
  elevation: { field: 'count', scale: { type: 'sqrt', range: [200, 2600] } },
  radius: 95,
  fill: {
    field: 'count',
    scale: { type: 'linear', range: ['#2b5f8e', '#3fae9c', '#e9d06a', '#f2836b'] },
  },
  opacity: 0.92,
});
