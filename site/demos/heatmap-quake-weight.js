import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [-122, 39],
      zoom: 5.1,
      viewMode: '2D',
      zooms: [4, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    });
    map.setLimitBounds(new window.AMap.Bounds([-139, 23], [-104, 55]));
    return map;
  },
});

await map.addLayer({
  id: 'heatmap',
  type: 'heatmap',
  data: 'https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr',
  weight: ({ properties }) => Math.max(0, properties.magnitude),
  radiusPixels: 28,
  intensity: 0.042,
  colorRamp: ['#28163800', '#704083', '#d3678e', '#ffb57d', '#fff0ab'],
});
