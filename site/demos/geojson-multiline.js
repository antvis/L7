import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [-93, 40],
      zoom: 4.3,
      viewMode: '2D',
      zooms: [2.8, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    });
    map.setLimitBounds(new window.AMap.Bounds([-166, 7], [-41, 73]));
    return map;
  },
});

const data = await fetch('https://mdn.alipayobjects.com/afts/file/MdqkT4x4lgsAAAAAgFAAAAgAetugAQFr').then((response) => response.json());

const coordinates = data.features.flatMap(({ geometry }) =>
  geometry.type === 'LineString' ? [geometry.coordinates] : geometry.coordinates,
);
const rivers = {
  type: 'FeatureCollection',
  features: [{ type: 'Feature', geometry: { type: 'MultiLineString', coordinates } }],
};

await map.addLayer({
  id: 'line',
  type: 'line',
  data: rivers,
  stroke: '#94e7f0',
  strokeWidth: 2.4,
});
