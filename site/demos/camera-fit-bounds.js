import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [-98, 39],
      zoom: 3.85,
      viewMode: '2D',
      zooms: [2.8, 20],
      showOversea: true,
      mapStyle: 'amap://styles/whitesmoke',
    });
    map.setLimitBounds(new window.AMap.Bounds([-166, 7], [-41, 73]));
    return map;
  },
});

await map.addLayer({
  id: 'lakes',
  type: 'polygon',
  data: 'https://mdn.alipayobjects.com/afts/file/xIEoQJfoxOsAAAAAgNAAAAgAetugAQFr',
  fill: '#256fa5',
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    'zoom-in',
    'zoom-out',
    {
      id: 'fit-lakes',
      label: 'Fit the Great Lakes',
      icon: 'Great Lakes',
      onClick: ({ map }) =>
        map.fitBounds(
          [
            [-93, 41],
            [-75, 50],
          ],
          { padding: 36 },
        ),
    },
  ],
});
