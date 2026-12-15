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

const csv = await fetch('https://mdn.alipayobjects.com/afts/file/AbpYSYAfFcIAAAAAbqAAAAgAetugAQFr').then((response) => response.text());
const features = csv
  .trim()
  .split('\n')
  .slice(1)
  .map((row) => {
    const [longitude, latitude, population] = row.split(',').map(Number);
    return {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [longitude, latitude] },
      properties: { population },
    };
  });

await map.addLayer({
  id: 'point',
  type: 'point',
  data: { type: 'FeatureCollection', features },
  radius: { field: 'population', scale: { type: 'sqrt', range: [2, 13] } },
  fill: '#ffd880',
  opacity: 0.82,
});
