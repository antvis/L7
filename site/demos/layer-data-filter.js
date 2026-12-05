import { Map } from '@antv/l7';

// Adapted from deck.gl Data filtering: https://deck.gl/docs/api-reference/extensions/data-filter-extension

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [-122, 39], zoom: 4.1, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#364c62',
});

const data = await fetch('/example-data/earthquakes.geojson').then((response) => response.json());

await map.addLayer({
  id: 'events',
  type: 'point',
  data,
  getRadius: {
    field: 'magnitude',
    scale: { type: 'sqrt', domain: [0, 7], range: [1.8, 14], clamp: true },
  },
  getFillColor: '#f7aa70',
  opacity: 0.72,
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'all',
      label: 'All earthquakes',
      icon: 'All',
      onClick: ({ map }) => map.setData('events', data),
    },
    {
      id: 'strong',
      label: 'Magnitude 3+',
      icon: 'M3+',
      onClick: ({ map }) =>
        map.setData('events', {
          ...data,
          features: data.features.filter(({ properties }) => properties.magnitude >= 3),
        }),
    },
  ],
});
