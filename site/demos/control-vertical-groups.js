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
  fill: '#66b0c8',
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'right-top',
  offsetX: -14,
  offsetY: 14,
  buttons: [['zoom-in', 'zoom-out'], ['reset-view']],
});
