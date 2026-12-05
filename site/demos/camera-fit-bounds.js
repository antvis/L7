import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [-98, 39], zoom: 2.85, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#314658',
});

await map.addLayer({
  id: 'lakes',
  type: 'polygon',
  data: '/example-data/lakes.geojson',
  getFillColor: '#81d0ed',
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    'zoom-in',
    'zoom-out',
    {
      id: 'fit-lakes',
      label: 'Fit the Great Lakes',
      icon: 'Great Lakes',
      onClick: ({ map }) =>
        map.fitBounds(
          [
            [-93, 41],
            [-75, 50],
          ],
          { padding: 36 },
        ),
    },
  ],
});
