import { Map } from '@antv/l7';

// Adapted from Leaflet Choropleth tutorial: https://leafletjs.com/examples/choropleth/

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
  id: 'polygon',
  type: 'polygon',
  opacity: 0.76,
  data: 'https://mdn.alipayobjects.com/afts/file/8R98T7u2TpoAAAAARXAAAAgAetugAQFr',
  fill: {
    field: 'density',
    scale: {
      type: 'threshold',
      domain: [10, 30, 60, 100, 250],
      range: ['#ffe6aa', '#ffc875', '#ffab59', '#f38151', '#d6564c', '#a23551'],
    },
  },
});
