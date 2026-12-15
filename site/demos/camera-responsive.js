import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [14, 48],
      zoom: 4.05,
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
  id: 'point',
  type: 'point',
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  radius: 4,
  fill: '#8be8d5',
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'bottom-left',
  offsetX: 14,
  offsetY: -14,
  buttons: [
    {
      id: 'resize',
      label: 'Toggle map width',
      icon: 'Resize',
      onClick: ({ map }) => {
        const container = map.getContainer();
        container.style.width = container.style.width ? '' : '72%';
      },
    },
  ],
});
