import { Map } from '@antv/l7';

// Load the AMap JS API with your own key and security configuration when running this example standalone.
const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [116.3956, 39.9392],
      viewMode: '2D',
      mapStyle: 'amap://styles/dark',
    }),
});
await map.ready;
map.fitBounds([[116.10, 39.67], [116.69, 40.21]], { padding: 24 });

await map.addLayer({
  id: 'subway-lines',
  type: 'line',
  data: 'https://gw.alipayobjects.com/os/basement_prod/0d2f0113-f48b-4db9-8adc-a3937243d5a3.json',
  strokeWidth: 1.5,
  strokeDasharray: [5, 5],
  stroke: {
    field: '标准名称',
    scale: { type: 'ordinal', range: ['#5B8FF9', '#5CCEA1', '#F6BD16'] },
  },
});
