import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Natural Earth river and lake centerlines with names and scale ranks.
const rivers = await fetch('https://mdn.alipayobjects.com/afts/file/MdqkT4x4lgsAAAAAgFAAAAgAetugAQFr').then((response) => response.json());
const names = ['Danube', 'Rhine', 'Rhône', 'Seine', 'Loire', 'Elbe', 'Vistula', 'Po', 'Ebro', 'Tajo'];
// Split the long jumps between disconnected paths in this dataset.
const features = rivers.features.filter(({ properties }) => names.includes(properties.name)).map((feature) => {
  const paths = [];
  for (const coordinates of feature.geometry.coordinates) {
    let start = 0;
    for (let index = 1; index < coordinates.length; index++) {
      const [lng, lat] = coordinates[index];
      const [previousLng, previousLat] = coordinates[index - 1];
      if (Math.hypot(lng - previousLng, lat - previousLat) <= 1) continue;
      paths.push(coordinates.slice(start, index));
      start = index;
    }
    paths.push(coordinates.slice(start));
  }
  return {
    ...feature,
    geometry: { ...feature.geometry, coordinates: paths.filter((path) => path.length >= 2) },
  };
});
const data = { type: 'FeatureCollection', features };

const container = document.getElementById('map');
const map = new Map({
  container,
  map: (container) => new MapLibreMap({
    container,
    bounds: [[-11, 37], [31, 55]],
    renderWorldCopies: false,
    attributionControl: { compact: false },
    maxBounds: [[-28, 27], [42, 72]],
    minZoom: 2,
    maxPitch: 0,
    style: 'https://tiles.openfreemap.org/styles/dark',
  }),
});
await map.ready;
map.fitBounds([[-11, 37], [31, 55]], { padding: 24 });

await map.addComponent({
  id: 'river-details', type: 'popup', coordinates: [0, 0], content: '', visible: false, offsetY: -10,
});
await map.addLayer({
  id: 'rivers',
  type: 'line',
  data,
  stroke: ({ properties }) => properties.name === 'Danube' ? '#f4c77b' : '#80dcd3',
  strokeWidth: ({ properties }) => properties.name === 'Danube' ? 3.5 : 2.6,
  onClick: ({ x, y, properties }) => {
    const coordinates = map.unproject([x / devicePixelRatio, y / devicePixelRatio]);
    if (coordinates) void map.updateComponent('river-details', {
      coordinates, content: properties.name, visible: true,
    });
  },
});

const labels = [
  ['Danube', [19.1, 45.1]],
  ['Rhine', [6.1, 51.6]],
  ['Loire', [0.4, 46.7]],
  ['Vistula', [20.0, 52.7]],
];
await map.addLayer({
  id: 'river-labels',
  type: 'text',
  data: {
    type: 'FeatureCollection',
    features: labels.map(([name, coordinates]) => ({
      type: 'Feature', properties: { name }, geometry: { type: 'Point', coordinates },
    })),
  },
  text: { field: 'name' },
  fill: '#effaf6',
  fontSize: 12,
  haloColor: '#172f38',
});
