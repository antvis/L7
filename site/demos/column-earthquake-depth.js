import { Map } from '@antv/l7';

const data = await fetch('/example-data/earthquakes.geojson').then((response) => response.json());

const map = new Map({
  container: 'map',
  map: {
    type: 'none',
    center: [-150.5, 62],
    zoom: 4.8,
    pitch: 56,
    bearing: -22,
    wrapLongitude: false,
  },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#243950',
});

await map.addLayer({
  id: 'column',
  type: 'column',
  data: {
    ...data,
    features: data.features.filter(({ properties }) => properties.magnitude >= 2.5),
  },
  getElevation: ({ properties }) => Math.max(0, properties.depth) * 1400,
  getRadius: 1800,
  getFillColor: { field: 'magnitude', scale: { type: 'linear', range: ['#5e87d7', '#ef8a80'] } },
});
