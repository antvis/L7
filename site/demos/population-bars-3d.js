import { Map } from '@antv/l7';

// Global population grid from the GHSL GHS-POP 2020 1 km dataset (Mollweide,
// reprojected to WGS84 cell centers). Each column height encodes the number
// of residents in that cell; color ramps from teal to warm yellow.

// GHSL 2020 population grid cells represented by WGS84 points with resident counts.
const data = await fetch('https://mdn.alipayobjects.com/afts/file/UIcBRZnuvTkAAAAAgDAAAAgAetugAQFr').then((response) => response.json());

const map = new Map({
  container: 'map',
  map: { type: 'globe', center: [110, 30], zoom: 2.6, pitch: 45 },
});

await map.addLayer({
  id: 'population-bars',
  type: 'column',
  data,
  elevation: ({ properties }) => Math.sqrt(properties.pop) * 900,
  radius: 0.28,
  fill: {
    field: 'pop',
    scale: {
      type: 'threshold',
      domain: [2000, 10000, 50000],
      range: ['#2c7fb8', '#41b6c4', '#a1dab4', '#fecc5c', '#e31a1c'],
    },
  },
  opacity: 0.9,
});
