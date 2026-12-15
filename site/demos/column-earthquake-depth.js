import { Map } from '@antv/l7';

const data = await fetch('https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr').then((response) => response.json());

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [-150.5, 62],
      zoom: 5.8,
      viewMode: '3D',
      pitch: 56,
      rotation: -22,
      maxPitch: 56,
      zooms: [5.6, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    });
    map.setLimitBounds(new window.AMap.Bounds([-175, 47], [-125, 73]));
    return map;
  },
});

await map.addLayer({
  id: 'column',
  type: 'column',
  data: {
    ...data,
    features: data.features.filter(({ properties }) => properties.magnitude >= 2.5),
  },
  elevation: ({ properties }) => Math.max(0, properties.depth) * 1400,
  radius: 1800,
  fill: { field: 'magnitude', scale: { type: 'linear', range: ['#5e87d7', '#ef8a80'] } },
});
