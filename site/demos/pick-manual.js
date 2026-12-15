import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-85, 45],
      zoom: 4.2,
      renderWorldCopies: false,
      maxBounds: [[-114, 27], [-54, 65]],
      minZoom: 2.5,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/positron',
    }),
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
  data: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/lakes.geojson',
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
