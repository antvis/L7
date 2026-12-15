import { Map } from '@antv/l7';

// Adapted from MapLibre GL JS Heatmap: https://maplibre.org/maplibre-gl-js/docs/examples/create-a-heatmap-layer/

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [-151, 62],
      zoom: 4.75,
      viewMode: '2D',
      zooms: [4, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    });
    map.setLimitBounds(new window.AMap.Bounds([-175, 47], [-125, 73]));
    return map;
  },
});

await map.addLayer({
  id: 'heatmap',
  type: 'heatmap',
  data: 'https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr',
  radiusPixels: 24,
  intensity: 0.08,
  colorRamp: ['#16436400', '#3476ab', '#71d5ce', '#fee891', '#fa826a'],
});
