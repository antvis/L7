import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [-85, 45],
      zoom: 5.2,
      viewMode: '2D',
      zooms: [3.5, 20],
      showOversea: true,
      mapStyle: 'amap://styles/whitesmoke',
    });
    map.setLimitBounds(new window.AMap.Bounds([-114, 27], [-54, 65]));
    return map;
  },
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
  data: 'https://mdn.alipayobjects.com/afts/file/xIEoQJfoxOsAAAAAgNAAAAgAetugAQFr',
  fill: '#599ec4',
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
