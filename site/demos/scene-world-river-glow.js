import { Map, tableFromGeoJSON } from '@antv/l7';

const { features: rivers } = await fetch('https://mdn.alipayobjects.com/afts/file/MdqkT4x4lgsAAAAAgFAAAAgAetugAQFr').then((response) => response.json());
const features = rivers.flatMap(({ geometry }) => geometry.coordinates.flat().map((coordinates) => ({
  type: 'Feature',
  geometry: { type: 'Point', coordinates },
})));
const points = tableFromGeoJSON({ type: 'FeatureCollection', features });

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [-95, 40.5],
      viewMode: '2D',
      zooms: [2.8, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    });
    map.setLimitBounds(new window.AMap.Bounds([-166, 7], [-41, 73]));
    return map;
  },
});
await map.ready;
map.fitBounds([[-132, 20], [-58, 61]], { padding: 16 });

await map.addLayer({
  id: 'river-halo',
  type: 'point',
  data: points,
  radius: 2.2,
  fill: '#1fb6d0',
  opacity: 0.07,
});

await map.addLayer({
  id: 'river-points',
  type: 'point',
  data: points,
  radius: 0.68,
  fill: '#87fae7',
  opacity: 0.39,
});
