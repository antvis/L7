import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-151, 62],
      zoom: 3.75,
      renderWorldCopies: false,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

const spec = await fetch('/example-data/quake-layer.json').then((response) => response.json());
const earthquakes = '/example-data/earthquakes.geojson';

await map.addLayer({ ...spec, data: earthquakes });
