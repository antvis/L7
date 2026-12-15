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
      mapStyle: 'amap://styles/normal',
    });
    map.setLimitBounds(new window.AMap.Bounds([-28, 27], [42, 72]));
    return map;
  },
});

await map.addComponent({
  id: 'paris',
  type: 'popup',
  coordinates: [2.35, 48.86],
  content: 'Paris',
  closeButton: false,
  offsetY: -14,
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'project',
      label: 'Project Paris',
      icon: 'Paris · px',
      onClick: ({ map }) => {
        const pixel = map.project([2.35, 48.86]);
        if (pixel)
          void map.updateComponent('paris', {
            content: `Paris · ${pixel.map(Math.round).join(', ')} px`,
          });
      },
    },
  ],
});
