import { Map } from '@antv/l7';

// Adapted from Leaflet Layer groups: https://leafletjs.com/examples/layers-control/

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [-88, 45], zoom: 4, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#394f54',
});

await map.addLayer({
  id: 'rivers',
  type: 'line',
  data: '/example-data/rivers.geojson',
  getColor: '#83daf0',
  getWidth: 2.4,
});

await map.addLayer({
  id: 'lakes',
  type: 'polygon',
  data: '/example-data/lakes.geojson',
  getFillColor: '#58a5c7',
});

const buttons = ['rivers', 'lakes'].map((id) => {
  let visible = true;
  return {
    id,
    label: `Toggle ${id}`,
    icon: id,
    async onClick({ map }) {
      visible = !visible;
      await map.updateLayer(id, { visible });
    },
  };
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: buttons,
});
