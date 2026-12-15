import { Map } from '@antv/l7';

// Adapted from deck.gl HexagonLayer: https://deck.gl/docs/api-reference/aggregation-layers/hexagon-layer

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
  id: 'hexagon',
  type: 'hexagon',
  data: 'https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr',
  radiusMeters: 63_000,
  fill: {
    field: 'count',
    scale: {
      type: 'threshold',
      domain: [5, 20, 60],
      range: ['#406d89', '#5daeb1', '#f6c174', '#ff795b'],
    },
  },
  opacity: 0.88,
});
