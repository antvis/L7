# Nighttime Earth and population cylinders

Spaced cylinders prioritize the most populated grid cells. Height encodes the resident population of each displayed cell.

Category: Map scenes
Run online: https://l7.antv.vision/examples/population-bars-3d/

```js
import { Map } from '@antv/l7';

// GHSL GHS-POP 2020 1 km grid cells reprojected to WGS84, with residents per cell.
const { features } = await fetch('https://mdn.alipayobjects.com/afts/file/UIcBRZnuvTkAAAAAgDAAAAgAetugAQFr').then((response) => response.json());
const radius = 12_000;
const spacingSquared = (radius * 2.2) ** 2;
const earthRadius = 6_371_008.8;
const centers = [];
// Keep the densest cells first and use 3D distances so spacing also works across the date line.
const cells = features.sort((a, b) => b.properties.pop - a.properties.pop).filter(({ geometry }) => {
  const [longitude, latitude] = geometry.coordinates.map((value) => value * Math.PI / 180);
  const parallelRadius = earthRadius * Math.cos(latitude);
  const x = parallelRadius * Math.cos(longitude);
  const y = parallelRadius * Math.sin(longitude);
  const z = earthRadius * Math.sin(latitude);
  if (centers.some(([cx, cy, cz]) => (x - cx) ** 2 + (y - cy) ** 2 + (z - cz) ** 2 < spacingSquared)) {
    return false;
  }
  centers.push([x, y, z]);
  return true;
});

const map = new Map({
  container: 'map',
  map: {
    type: 'globe', center: [100, 24], zoom: -0.1,
    atmosphere: { color: '#76b8ff', thickness: 0.065, opacity: 0.85 },
  },
});

await map.addLayer({
  id: 'night-lights', type: 'bitmap',
  // Color-enhanced 2024 global VIIRS-like night lights image.
  image: 'https://mdn.alipayobjects.com/afts/img/m2iUSYbtpSsAAAAAgBAAAAgAetugAQFr/original',
  bounds: [-180, -90, 180, 90],
});

await map.addLayer({
  id: 'world-coastline', type: 'polygon', data: '/world-land.geojson',
  fill: '#00000000', stroke: '#7ca8d2', strokeWidth: 0.7, opacity: 0.5,
});

await map.addLayer({
  id: 'world-boundaries', type: 'line',
  data: 'https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@v5.1.2/geojson/ne_110m_admin_0_boundary_lines_land.geojson',
  stroke: '#9bc7ed', strokeWidth: 0.8, opacity: 0.7,
});

await map.addLayer({
  id: 'population-bars',
  type: 'column',
  data: { type: 'FeatureCollection', features: cells },
  shape: 'cylinder',
  elevation: ({ properties }) => Math.sqrt(properties.pop) * 900,
  radius,
  fill: {
    field: 'pop',
    scale: {
      type: 'threshold',
      domain: [25000, 35000, 50000, 75000],
      range: ['#2c7fb8', '#41b6c4', '#a1dab4', '#fecc5c', '#e31a1c'],
    },
  },
});
```
