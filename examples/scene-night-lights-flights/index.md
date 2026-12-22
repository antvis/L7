# Nighttime Earth and 3D flight routes

Explore 30 major cities, 24 aviation hubs, and 600 flight routes over 2024 nighttime lights. Drag to rotate the globe. Highlights travel along the arcs, and longer routes arch higher above the surface.

Category: Map scenes
Run online: https://l7.antv.vision/examples/scene-night-lights-flights/

```js
import { Map } from '@antv/l7';

const [cities, { arcs, hubs }] = await Promise.all([
  // Coordinates, labels, and tiers for 30 cities shown on the globe.
  fetch('https://mdn.alipayobjects.com/afts/file/-nSUSYy2S5YAAAAAQEAAAAgAetugAQFr/original').then((response) => response.json()),
  // Selected OpenFlights routes and OurAirports hubs for the animated arcs.
  fetch('https://mdn.alipayobjects.com/afts/file/MGWsSLf42t0AAAAARhAAAAgAetugAQFr/original').then((response) => response.json()),
]);

const cityNameField = document.documentElement.lang.startsWith('zh') ? 'name' : 'nameEn';
const map = new Map({
  container: 'map',
  map: {
    type: 'globe', center: [25, 26], zoom: -0.13,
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
  id: 'flight-paths', type: 'arc', data: arcs,
  arcHeight: 0.15,
  stroke: ({ properties }) => properties.stroke.slice(0, 7),
  strokeWidth: ({ properties }) => properties.width * 1.65,
  glow: { radius: ({ properties }) => properties.width >= 0.95 ? 4 : 0, opacity: 0.45 },
  opacity: 0.8,
  strokeAnimation: matchMedia('(prefers-reduced-motion: reduce)').matches ? undefined : { duration: 4400 },
});

await map.addLayer({
  id: 'airport-hubs', type: 'point', data: hubs,
  radius: 2, fill: '#ffcb81b0',
});

await map.addLayer({
  id: 'key-cities', type: 'point', data: cities,
  radius: ({ properties }) => properties.tier === 1 ? 4 : 2.8,
  glow: { radius: 6, color: '#ffb45a', opacity: 0.65 },
  fill: '#fff1c4', stroke: '#271a18', strokeWidth: 1,
});

await map.addLayer({
  id: 'city-labels', type: 'text', data: cities,
  text: { field: cityNameField },
  fontSize: ({ properties }) => properties.tier === 1 ? 13 : 11,
  fill: '#fff1d7', haloColor: '#101019',
  anchor: [0.5, 1], offset: [0, -7],
  collision: true, collisionPriority: ({ properties }) => -properties.tier,
});

await map.addComponent({
  id: 'navigation', type: 'control', position: 'top-right',
  buttons: ['reset-view'],
});
```
