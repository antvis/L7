import { Map, tableFromGeoJSON } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const { features: rivers } = await fetch('/example-data/rivers.geojson').then((response) => response.json());
const features = rivers.flatMap(({ geometry }) => geometry.coordinates.flat().map((coordinates) => ({
  type: 'Feature',
  geometry: { type: 'Point', coordinates },
})));
const points = tableFromGeoJSON({ type: 'FeatureCollection', features });

const map = new Map({
  container: 'map',
  map: (container) => new MapLibreMap({
    container,
    bounds: [[-132, 20], [-58, 61]],
    fitBoundsOptions: { padding: 16 },
    renderWorldCopies: false,
    maxBounds: [[-166, 7], [-41, 73]],
    minZoom: 1.8,
    maxPitch: 0,
    style: 'https://tiles.openfreemap.org/styles/fiord',
  }),
});

await map.addLayer({
  id: 'river-halo',
  type: 'point',
  data: points,
  getRadius: 2.2,
  getFillColor: '#1fb6d0',
  opacity: 0.07,
});

await map.addLayer({
  id: 'river-points',
  type: 'point',
  data: points,
  getRadius: 0.68,
  getFillColor: '#87fae7',
  opacity: 0.39,
});
