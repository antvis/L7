import { Map } from '@antv/l7';

// Adapted from Mapbox WebGL Wind: https://github.com/mapbox/webgl-wind

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [-60, 8],
      zoom: 2.5,
      viewMode: '2D',
      zooms: [2.2, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    });
    map.setLimitBounds(new window.AMap.Bounds([-105, -65], [-15, 65]));
    return map;
  },
});

await map.addLayer({
  id: 'wind',
  type: 'wind',
  data: 'https://mdn.alipayobjects.com/afts/file/_7S-RqkwjkQAAAAAgBAAAAgAetugAQFr',
  stroke: '#82dded',
  particleCount: 1600,
  trailLengthPixels: 16,
  speedFactor: 20_000,
});
