import { Map } from '@antv/l7';

// Adapted from OpenLayers Custom control: https://openlayers.org/en/latest/examples/custom-controls.html

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [14, 48], zoom: 3.05, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#324657',
});

await map.addLayer({
  id: 'cities',
  type: 'point',
  data: '/example-data/cities.geojson',
  getRadius: 5,
  getFillColor: '#86d3bb',
});

const pin = document.createElement('span');
pin.textContent = '⌖';
pin.style.color = '#006e6c';

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'london',
      label: 'Go to London',
      icon: pin,
      onClick: ({ map }) => map.setCamera({ longitude: -0.1276, latitude: 51.5072, zoom: 6.5 }),
    },
  ],
});
