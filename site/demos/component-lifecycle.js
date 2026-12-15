import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [16, 46],
      zoom: 4.9,
      viewMode: '2D',
      zooms: [3, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    });
    map.setLimitBounds(new window.AMap.Bounds([-28, 27], [42, 72]));
    return map;
  },
});

await map.addLayer({
  id: 'line',
  type: 'line',
  data: 'https://mdn.alipayobjects.com/afts/file/MdqkT4x4lgsAAAAAgFAAAAgAetugAQFr',
  strokeWidth: 1.8,
  stroke: '#e4c98c',
});

await map.addComponent({
  id: 'distance',
  type: 'scale',
  offsetX: 16,
  offsetY: -16,
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'toggle-scale',
      label: 'Toggle scale bar',
      icon: 'Scale',
      async onClick({ map }) {
        if (map.getComponent('distance')) map.removeComponent('distance');
        else await map.addComponent({ id: 'distance', type: 'scale', offsetX: 16, offsetY: -16 });
      },
    },
  ],
});
