import { Map } from '@antv/l7';
import '@antv/l7/loaders/cog';

// NOAA GFS 0.25° global 2 m temperature in °C, analysis cycle 2026-12-16 12Z.

const map = new Map({
  container: 'map',
  map: {
    type: 'globe', center: [105, 25], zoom: -0.12,
    atmosphere: { color: '#76b8ff', thickness: 0.08, opacity: 0.85 },
  },
});

await map.addLayer({
  id: 'temperature-grid',
  type: 'cog',
  data: 'https://mdn.alipayobjects.com/afts/file/WRSuTI-00I4AAAAAgCAAAAgAetugAQFr/original',
  analysis: {
    operation: 'band',
    bands: [0],
    domain: [-30, 40],
    colorRamp: ['#172554', '#1d4ed8', '#22d3ee', '#a3e635', '#facc15', '#f97316', '#ef4444', '#fef3c7'],
  },
  opacity: 0.85,
});
