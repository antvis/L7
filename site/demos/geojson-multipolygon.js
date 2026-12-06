import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [126, 0],
      zoom: 3.5,
      renderWorldCopies: false,
      style: 'https://tiles.openfreemap.org/styles/positron',
    }),
});

const data = await fetch('/example-data/countries.geojson').then((response) => response.json());

const islands = {
  ...data,
  features: data.features.filter(({ geometry }) => geometry.coordinates.length > 1),
};

await map.addLayer({
  id: 'polygon',
  type: 'polygon',
  opacity: 0.76,
  data: islands,
  getFillColor: '#4bb8a7',
});
