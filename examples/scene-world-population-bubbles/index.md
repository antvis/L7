# World city population bubbles

Compare population across Natural Earth’s sample of cities by bubble size and color. Select a bubble for the city name and population.

Category: Map scenes
Run online: https://l7.antv.vision/examples/scene-world-population-bubbles/

```js
import { Map } from '@antv/l7';

// GeoNames city locations with names, population counts, and capital flags.
const { features } = await fetch('https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr').then((response) => response.json());
const cities = features
  .filter(({ properties }) => properties.population >= 250_000)
  .sort((a, b) => b.properties.population - a.properties.population);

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
});

await map.addComponent({
  id: 'city-details', type: 'popup', coordinates: [0, 0], content: '', visible: false, offsetY: -8,
});

const domain = [250_000, 36_000_000];
const populationFormat = new Intl.NumberFormat();
await map.addLayer({
  id: 'city-population',
  type: 'point',
  data: { type: 'FeatureCollection', features: cities },
  radius: {
    field: 'population',
    scale: { type: 'sqrt', domain, range: [2.6, 17], clamp: true },
  },
  fill: {
    field: 'population',
    scale: { type: 'sqrt', domain, range: ['#34b6b7', '#74dfad', '#cef8d6'], clamp: true },
  },
  opacity: 0.68,
  onClick: ({ featureIndex, properties }) => {
    void map.updateComponent('city-details', {
      coordinates: cities[featureIndex].geometry.coordinates,
      content: `${properties.name} · ${populationFormat.format(properties.population)}`,
      visible: true,
    });
  },
});
```
