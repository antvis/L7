import { Map } from '@antv/l7';

const [units, amenities, occupants] = await Promise.all([
  // Indoor unit polygons by floor in Hysan Place, Hong Kong.
  fetch('https://mdn.alipayobjects.com/afts/file/JF3zQ7M0dz0AAAAAR7AAAAgAetugAQFr').then((response) => response.json()),
  // Amenity locations by floor in Hysan Place, Hong Kong.
  fetch('https://mdn.alipayobjects.com/afts/file/wLJoS69AsVcAAAAAQmAAAAgAetugAQFr').then((response) => response.json()),
  // Shop locations and labels by floor in Hysan Place, Hong Kong.
  fetch('https://mdn.alipayobjects.com/afts/file/uD09SYPHBykAAAAAQKAAAAgAetugAQFr').then((response) => response.json()),
]);

const levels = ['G/F', '1/F', '4/F', '6/F'];
let currentLevel = '1/F';

const container = document.getElementById('map');
container.style.background = 'radial-gradient(ellipse at center, #243247, #141928)';
const map = new Map({
  container,
  map: {
    type: 'cartesian',
    metersPerUnit: 1,
  },
});
await map.ready;

await map.addComponent({
  id: 'details',
  type: 'popup',
  coordinates: [0, 0],
  content: '',
  visible: false,
  offsetY: -12,
});

const unitColors = {
  room: '#3d6ea5',
  walkway: '#2c4a68',
  lobby: '#3a5f82',
  elevator: '#c9a227',
  escalator: '#b8860b',
  stairs: '#8b7355',
  steps: '#8b7355',
  ramp: '#6b7d8f',
  parking: '#4a5568',
  foodservice: '#a5623d',
  'restroom.unisex': '#5f8a6b',
  'restroom.female': '#5f8a6b',
  'restroom.male': '#5f8a6b',
  'restroom.wheelchair': '#5f8a6b',
  opentobelow: '#263449',
  unspecified: '#33506e',
};

function filterLevel(data) {
  return {
    type: 'FeatureCollection',
    features: data.features.filter((feature) => feature.properties.level === currentLevel),
  };
}

await map.addLayer({
  id: 'units',
  type: 'polygon',
  data: filterLevel(units),
  fill: {
    field: 'category',
    scale: {
      type: 'ordinal',
      domain: Object.keys(unitColors),
      range: Object.values(unitColors),
      unknown: '#33506e',
    },
  },
  opacity: 0.92,
  strokeColor: '#1c2c3f',
  strokeWidth: 0.6,
  pickable: true,
  onClick: ({ x, y, properties }) => {
    const coordinates = map.unproject([x / devicePixelRatio, y / devicePixelRatio]);
    if (!coordinates) return;
    const shop = occupants.features.find(
      (item) => item.properties.level === currentLevel
        && item.properties.name
        && item.geometry
        && Math.abs(item.geometry.coordinates[0] - coordinates[0]) < 0.0004
        && Math.abs(item.geometry.coordinates[1] - coordinates[1]) < 0.0004,
    );
    const content = shop ? `${shop.properties.name} · ${shop.properties.nameZh ?? ''}` : properties.category;
    void map.updateComponent('details', { coordinates, content, visible: true });
  },
});

await map.addLayer({
  id: 'amenities',
  type: 'point',
  data: filterLevel(amenities),
  radius: 2.4,
  fill: '#7fd4c1',
  opacity: 0.9,
});

await map.addLayer({
  id: 'shop-labels',
  type: 'text',
  data: {
    type: 'FeatureCollection',
    features: occupants.features.filter(
      (feature) => feature.properties.level === currentLevel && feature.geometry,
    ),
  },
  text: { field: 'name' },
  fill: '#e8eef5',
  haloColor: '#141928',
  fontSize: 11,
});

const bounds = [[Infinity, Infinity], [-Infinity, -Infinity]];
for (const feature of units.features) {
  for (const ring of feature.geometry.coordinates) {
    for (const [lng, lat] of ring) {
      bounds[0][0] = Math.min(bounds[0][0], lng);
      bounds[0][1] = Math.min(bounds[0][1], lat);
      bounds[1][0] = Math.max(bounds[1][0], lng);
      bounds[1][1] = Math.max(bounds[1][1], lat);
    }
  }
}
map.fitBounds(bounds, { padding: 36 });

const bar = document.createElement('div');
bar.style.cssText = 'position:absolute;top:12px;left:12px;z-index:10;display:flex;gap:6px;';
container.append(bar);

for (const level of levels) {
  const button = document.createElement('button');
  button.textContent = level;
  button.dataset.level = level;
  button.style.cssText = [
    'padding:5px 12px', 'border:1px solid #3d5a7a', 'border-radius:4px',
    'background:#1c2c3f', 'color:#cfdcea', 'font-size:12px', 'cursor:pointer',
  ].join(';');
  if (level === currentLevel) {
    button.style.background = '#3d6ea5';
    button.style.color = '#ffffff';
  }
  button.addEventListener('click', () => {
    if (level === currentLevel) return;
    currentLevel = level;
    for (const other of bar.children) {
      const active = other.dataset.level === currentLevel;
      other.style.background = active ? '#3d6ea5' : '#1c2c3f';
      other.style.color = active ? '#ffffff' : '#cfdcea';
    }
    updateLayers();
  });
  bar.append(button);
}

async function updateLayers() {
  await Promise.all([
    map.setData('units', filterLevel(units)),
    map.setData('amenities', filterLevel(amenities)),
    map.setData('shop-labels', {
      type: 'FeatureCollection',
      features: occupants.features.filter(
        (feature) => feature.properties.level === currentLevel && feature.geometry,
      ),
    }),
  ]);
}
