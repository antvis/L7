# World city population bubbles

Compare city populations from GeoNames by bubble size and color. Zoom in to see more cities and labels, or select a bubble for the exact population.

Category: Layers
Run online: https://l7.antv.vision/examples/scene-world-population-bubbles/

```js
import { Map } from '@antv/l7';

// GeoNames city locations with names, population counts, and capital flags.
const { features } = await fetch('https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr').then((response) => response.json());

const container = document.getElementById('map');
container.style.background = '#0a1620';
const map = new Map({ container, map: { type: 'none', wrapLongitude: false } });
await map.ready;
map.fitBounds([[-179, -56], [179, 76]], { padding: 18 });

await map.addLayer({
  id: 'land',
  type: 'polygon',
  // Natural Earth generalized land polygons for the global basemap.
  data: '/world-land.geojson',
  fill: '#1b3340',
  stroke: '#385565',
  strokeWidth: 0.8,
});

await map.addComponent({
  id: 'city-details', type: 'popup', coordinates: [0, 0], content: '', visible: false, offsetY: -8,
});

const domain = [250_000, 36_000_000];
const populationFormat = new Intl.NumberFormat('en');
const compactPopulation = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 });

// Add progressively smaller cities as the map gains room for them. Tiers do not duplicate cities.
const pointTiers = [[undefined, 3_000_000], [3.5, 1_000_000], [5.5, 250_000]];
const labelTiers = [[undefined, 8_000_000], [3.5, 2_000_000], [5.5, 750_000], [7.5, 250_000]];
function citiesInTier(tiers, index) {
  const [, minimum] = tiers[index];
  const maximum = tiers[index - 1]?.[1] ?? Infinity;
  return features.filter(({ properties: { population } }) => population >= minimum && population < maximum);
}

for (const [index, [minVisibleZoom]] of pointTiers.entries()) {
  const cities = citiesInTier(pointTiers, index);
  await map.addLayer({
    id: `city-population-${index}`, type: 'point', minVisibleZoom,
    data: { type: 'FeatureCollection', features: cities },
    radius: {
      field: 'population',
      scale: { type: 'sqrt', domain, range: [2.6, 17], clamp: true },
    },
    fill: {
      field: 'population',
      scale: { type: 'sqrt', domain, range: ['#34b6b7', '#74dfad', '#cef8d6'], clamp: true },
    },
    stroke: '#102a38',
    strokeWidth: 0.8,
    opacity: 0.68,
    onClick: ({ featureIndex, properties }) => {
      void map.updateComponent('city-details', {
        coordinates: cities[featureIndex].geometry.coordinates,
        content: `${properties.name} · ${populationFormat.format(properties.population)}`,
        visible: true,
      });
    },
  });
}

for (const [index, [minVisibleZoom]] of labelTiers.entries()) {
  await map.addLayer({
    id: `city-labels-${index}`, type: 'text', minVisibleZoom,
    data: { type: 'FeatureCollection', features: citiesInTier(labelTiers, index) },
    text: ({ properties }) => `${properties.name} · ${compactPopulation.format(properties.population)}`,
    fontSize: 11, fontWeight: '600', fill: '#e0fbf4', haloColor: '#0a1620',
    anchor: [0.5, 1], offset: [0, index === 0 ? -17 : -9],
    collisionGroup: 'population-labels', collisionPriority: { field: 'population' },
  });
}
```
