import { Map, tableFromGeoJSON } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const { features: trips } = await fetch('https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/nyc-trips.geojson').then((response) => response.json());
const segments = [];
for (const { geometry: { coordinates } } of trips) {
  for (let index = 1; index < coordinates.length; index++) {
    const start = coordinates[index - 1];
    const end = coordinates[index];
    if (start[0] !== end[0] || start[1] !== end[1]) segments.push([start, end]);
  }
}

// Interpolate within each trip segment to render 100,000 points from the GPS tracks.
const pointCount = 100_000;
const features = segments.flatMap(([[x0, y0], [x1, y1]], index) => {
  const count = Math.floor((index + 1) * pointCount / segments.length)
    - Math.floor(index * pointCount / segments.length);
  return Array.from({ length: count }, (_, sample) => {
    const t = sample / count;
    return {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t] },
    };
  });
});
const points = tableFromGeoJSON({ type: 'FeatureCollection', features });

const map = new Map({
  container: 'map',
  map: (container) => new MapLibreMap({
    container,
    bounds: [[-74.026, 40.659], [-73.874, 40.844]],
    fitBoundsOptions: { padding: 24 },
    renderWorldCopies: false,
    maxBounds: [[-82, 32], [-65, 49]],
    minZoom: 5,
    maxPitch: 0,
    style: 'https://tiles.openfreemap.org/styles/dark',
  }),
});

await map.addLayer({
  id: 'trail-halo',
  type: 'point',
  data: points,
  radius: 2.1,
  fill: '#554cfa',
  opacity: 0.035,
});

await map.addLayer({
  id: 'trail-points',
  type: 'point',
  data: points,
  radius: 0.7,
  fill: '#ac9bff',
  opacity: 0.23,
});
