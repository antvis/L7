import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-93, 40],
      zoom: 3.3,
      renderWorldCopies: false,
      maxBounds: [[-166, 7], [-41, 73]],
      minZoom: 1.8,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

const data = await fetch('https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/rivers.geojson').then((response) => response.json());

const coordinates = data.features.flatMap(({ geometry }) =>
  geometry.type === 'LineString' ? [geometry.coordinates] : geometry.coordinates,
);
const rivers = {
  type: 'FeatureCollection',
  features: [{ type: 'Feature', geometry: { type: 'MultiLineString', coordinates } }],
};

await map.addLayer({
  id: 'line',
  type: 'line',
  data: rivers,
  stroke: '#94e7f0',
  strokeWidth: 2.4,
});
