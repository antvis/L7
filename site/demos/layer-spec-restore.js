import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [-151, 62], zoom: 3.75, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#263d51',
});

const spec = await fetch('/example-data/quake-layer.json').then((response) => response.json());
const earthquakes = '/example-data/earthquakes.geojson';

await map.addLayer({ ...spec, data: earthquakes });
