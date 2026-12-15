import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [6, 24],
      zoom: 2,
      viewMode: '2D',
      zooms: [2.5, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    });
    map.setLimitBounds(new window.AMap.Bounds([-83, -53], [32, 69]));
    return map;
  },
});

await map.addLayer({
  id: 'raster-tile',
  type: 'raster-tile',
  data: 'https://mdn.alipayobjects.com/afts/file/sp6ZTYa8ggMAAAAARXAAAAgAetugAQFr' + '#{z}/{x}/{y}',
  maxTileZoom: 0,
  opacity: 0.52,
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: ['zoom-in', 'zoom-out', 'reset-view'],
});
