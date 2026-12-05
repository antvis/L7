import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [-85, 45], zoom: 4.2, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#4b7069',
});

await map.addComponent({
  id: 'lake',
  type: 'popup',
  coordinates: [0, 0],
  content: '',
  visible: false,
  offsetY: -12,
});

await map.addLayer({
  id: 'polygon',
  type: 'polygon',
  data: '/example-data/lakes.geojson',
  getFillColor: '#599ec4',
  pickable: true,
});

const container = map.getContainer();
container.addEventListener('dblclick', ({ clientX, clientY }) => {
  const { left, top } = container.getBoundingClientRect();
  const point = [clientX - left, clientY - top];
  const hit = map.pick(point.map((value) => value * devicePixelRatio));
  if (!hit) return;

  const coordinates = map.unproject(point);
  if (coordinates)
    void map.updateComponent('lake', { coordinates, content: hit.properties.name, visible: true });
});
