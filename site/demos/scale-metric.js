import { Map } from '@antv/l7';

// Adapted from OpenLayers Scale line: https://openlayers.org/en/latest/examples/scale-line.html

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [-85, 45],
      zoom: 5.35,
      viewMode: '2D',
      zooms: [3.5, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    });
    map.setLimitBounds(new window.AMap.Bounds([-114, 27], [-54, 65]));
    return map;
  },
});

await map.addLayer({
  id: 'polygon',
  type: 'polygon',
  data: 'https://mdn.alipayobjects.com/afts/file/xIEoQJfoxOsAAAAAgNAAAAgAetugAQFr',
  fill: '#75c3e2',
});

await map.addComponent({
  id: 'scale',
  type: 'scale',
  position: 'bottom-left',
  offsetX: 16,
  offsetY: -16,
  maxWidth: 140,
  unit: 'metric',
});
