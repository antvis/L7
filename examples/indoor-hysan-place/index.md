# Hong Kong mall indoor map

Render four floors of Hysan Place from Hong Kong Lands Department 3D indoor data, with floor switching for shops and amenities.

Category: Basemaps
Run online: https://l7.antv.vision/examples/indoor-hysan-place/

```js
import { Map } from '@antv/l7';

const [units, amenities, occupants] = await Promise.all([
  // Indoor unit polygons by floor in Hysan Place, Hong Kong.
  fetch('/example-data/hysan-units.geojson').then((response) => response.json()),
  // Amenity locations by floor in Hysan Place, Hong Kong.
  fetch('/example-data/hysan-amenities.geojson').then((response) => response.json()),
  // Shop locations and labels by floor in Hysan Place, Hong Kong.
  fetch('/example-data/hysan-occupants.geojson').then((response) => response.json()),
]);

const levels = ['G/F', '1/F', '3/F', '5/F'];
// The source records floor elevations, so use a uniform display height for the units.
const unitHeight = 3;
let currentLevel = '1/F';

// Keep GPU coordinates close to zero at indoor zoom levels.
const [originLng, originLat] = [114.183, 22.28];
const metersPerDegree = 111319.49;
const metersPerDegreeLng = metersPerDegree * Math.cos(originLat * Math.PI / 180);

function toLocalMeters([lng, lat, ...rest]) {
  return [(lng - originLng) * metersPerDegreeLng, (lat - originLat) * metersPerDegree, ...rest];
}

for (const { geometry } of units.features) {
  geometry.coordinates = geometry.coordinates.map((ring) => ring.map(toLocalMeters));
}
for (const { geometry } of amenities.features) {
  const [x, y] = toLocalMeters(geometry.coordinates);
  geometry.coordinates = [x, y, unitHeight];
}
for (const { geometry } of occupants.features) {
  if (geometry) geometry.coordinates = toLocalMeters(geometry.coordinates);
}

const bounds = [[Infinity, Infinity], [-Infinity, -Infinity]];
for (const { geometry } of units.features) {
  for (const ring of geometry.coordinates) {
    for (const [x, y] of ring) {
      bounds[0][0] = Math.min(bounds[0][0], x);
      bounds[0][1] = Math.min(bounds[0][1], y);
      bounds[1][0] = Math.max(bounds[1][0], x);
      bounds[1][1] = Math.max(bounds[1][1], y);
    }
  }
}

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
map.resetCameraClippingRange([[...bounds[0], 0], [...bounds[1], unitHeight]]);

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
  elevation: unitHeight,
  pickable: true,
  onClick: ({ coordinate: coordinates, properties }) => {
    if (!coordinates) return;
    const shop = occupants.features.find(
      (item) => item.properties.level === currentLevel
        && item.properties.name
        && item.geometry
        && Math.abs(item.geometry.coordinates[0] - coordinates[0]) < 0.0004 * metersPerDegreeLng
        && Math.abs(item.geometry.coordinates[1] - coordinates[1]) < 0.0004 * metersPerDegree,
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

map.fitBounds(bounds, { padding: 36 });
map.setPitch(45);

await map.addComponent({
  id: 'levels',
  type: 'control',
  position: 'top-left',
  offsetX: 14,
  offsetY: 14,
  buttons: levels.map((level) => ({
    id: level,
    label: `Switch to ${level}`,
    icon: level,
    onClick: () => {
      if (level === currentLevel) return;
      currentLevel = level;
      void updateLayers();
    },
  })),
});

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
```
