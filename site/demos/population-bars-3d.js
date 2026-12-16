import { Map } from '@antv/l7';

// Global population grid from the GHSL GHS-POP 2020 1 km dataset (Mollweide,
// reprojected to WGS84 cell centers). Each column height encodes the number
// of residents in that cell; color groups cells by population.

const data = await fetch('https://mdn.alipayobjects.com/afts/file/UIcBRZnuvTkAAAAAgDAAAAgAetugAQFr').then((response) => response.json());

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [110, 30], zoom: 3.6, pitch: 45,
      viewMode: '3D',
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'population-bars',
  type: 'column',
  data,
  elevation: ({ properties }) => Math.sqrt(properties.pop) * 900,
  radius: 12_000,
  fill: {
    field: 'pop',
    scale: {
      type: 'threshold',
      domain: [25000, 35000, 50000, 100000],
      range: ['#2c7fb8', '#41b6c4', '#a1dab4', '#fecc5c', '#e31a1c'],
    },
  },
  opacity: 0.9,
});
