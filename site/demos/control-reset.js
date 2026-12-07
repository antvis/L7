import { Map } from '@antv/l7';

// Load the AMap JS API with your own key and security configuration when running this example standalone.
const map = new Map({
  container: 'map',
  map: (container) => new window.AMap.Map(container, {
    center: [120.1478, 30.2455],
    zoom: 12,
    viewMode: '2D',
    mapStyle: 'amap://styles/darkblue',
  }),
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'bottom-right',
  offsetX: -14,
  offsetY: -14,
  buttons: ['reset-view'],
});
