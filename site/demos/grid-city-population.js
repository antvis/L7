import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [112, 31], zoom: 2.7, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#243950',
});

await map.addLayer({
  id: 'grid',
  type: 'grid',
  data: '/example-data/cities.geojson',
  cellSizeMeters: 220_000,
  getWeight: { field: 'population' },
  getFillColor: {
    field: 'weightSum',
    scale: {
      type: 'threshold',
      domain: [2e6, 6e6, 15e6],
      range: ['#426b8c', '#62a3b3', '#f0a67a', '#ffe496'],
    },
  },
});
