import { Map } from '@antv/l7';

// Adapted from deck.gl TripsLayer: https://deck.gl/docs/api-reference/geo-layers/trips-layer

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [-73.98, 40.73],
      zoom: 12.4,
      viewMode: '2D',
      zooms: [6, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    });
    map.setLimitBounds(new window.AMap.Bounds([-82, 32], [-65, 49]));
    return map;
  },
});

const data = 'https://mdn.alipayobjects.com/afts/file/3Q6PQoaMyZcAAAAAXmAAAAgAetugAQFr';
await map.addLayer({
  id: 'streets',
  type: 'line',
  data,
  stroke: '#314561',
  strokeWidth: 1,
  opacity: 0.7,
});

await map.addLayer({
  id: 'trips',
  type: 'trips',
  data,
  stroke: ({ properties }) => (properties.vendor === 0 ? '#79ebdc' : '#ff9987'),
  strokeWidth: 3.5,
  speed: 14,
  trailDuration: 95,
});
