import { Map, tableFromGeoJSON } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-19, 7],
      zoom: 2.4,
      renderWorldCopies: false,
      maxBounds: [[-130, -53], [23, 71]],
      minZoom: 1.2,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

const data = await fetch('/example-data/cities.geojson').then((response) => response.json());

const table = tableFromGeoJSON({
  ...data,
  features: data.features.filter(({ properties }) => properties.population > 5_000_000),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  data: table,
  getRadius: 8,
  getFillColor: '#db7f50',
});

await map.addLayer({
  id: 'text',
  type: 'text',
  data: table,
  getText: { field: 'name' },
  getSize: 13,
  getColor: '#fff2c9',
  outlineColor: '#39252b',
});
