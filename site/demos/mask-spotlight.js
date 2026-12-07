import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-122, 39],
      zoom: 4.1,
      renderWorldCopies: false,
      maxBounds: [[-139, 23], [-104, 55]],
      minZoom: 3,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/fiord',
    }),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  data: '/example-data/earthquakes.geojson',
  getRadius: {
    field: 'magnitude',
    scale: { type: 'sqrt', domain: [0, 7], range: [1.8, 14], clamp: true },
  },
  getFillColor: '#f7aa70',
  opacity: 0.72,
});

const states = await fetch('/example-data/us-states.geojson').then((response) => response.json());

await map.addLayer({
  id: 'mask',
  type: 'mask',
  data: {
    ...states,
    features: states.features.filter(({ properties }) => properties.name === 'California'),
  },
  color: '#10182778',
});
