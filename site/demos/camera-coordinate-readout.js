import { Map } from '@antv/l7';

// Adapted from OpenLayers Mouse position: https://openlayers.org/en/latest/examples/mouse-position.html

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [14, 48], zoom: 3.05, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#4f6257',
});

await map.addComponent({
  id: 'readout',
  type: 'popup',
  coordinates: [14, 48],
  content: 'Move over the map',
  closeButton: false,
});

const container = map.getContainer();
container.addEventListener('pointermove', ({ clientX, clientY }) => {
  const { left, top } = container.getBoundingClientRect();
  const position = map.unproject([clientX - left, clientY - top]);
  if (!position) return;

  const [lon, lat] = position;
  void map.updateComponent('readout', {
    coordinates: position,
    content: `${lat.toFixed(3)}°, ${lon.toFixed(3)}°`,
    offsetY: -12,
  });
});
