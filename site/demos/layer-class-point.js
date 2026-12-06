import { Map, PointLayer, tableFromGeoJSON } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [14, 48],
      zoom: 3.05,
      renderWorldCopies: false,
      style: 'https://tiles.openfreemap.org/styles/liberty',
    }),
});

const data = await fetch('/example-data/cities.geojson').then((response) => response.json());

const table = tableFromGeoJSON(data);
const layer = new PointLayer(table, {
  id: 'cities',
  getRadius: ({ properties }) => (properties.capital ? 7 : 4),
  getFillColor: '#97d9ef',
});
await map.addLayer(layer);
