# Scrub and replay taxi tracks

Freeze the tracks at 9 or 20 minutes, or loop through the same GeoArrow trajectories.

Category: Layers
Run online: https://l7.antv.vision/examples/trips-scrubber/

```js
import { Map, tableFromGeoJSON } from '@antv/l7';

// Adapted from deck.gl TripsLayer: https://deck.gl/docs/api-reference/geo-layers/trips-layer

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [-73.98, 40.73], zoom: 12.4, backgroundColor: '#0c1e32' },
});

await map.addLayer({
  id: 'boroughs', type: 'polygon', data: '/example-data/nyc-borough-boundaries.geojson',
  fill: '#20354a', stroke: '#456178', strokeWidth: 1,
});

// Sampled NYC taxi routes from deck.gl with rebased timestamps.
const routes = await fetch('https://mdn.alipayobjects.com/afts/file/3Q6PQoaMyZcAAAAAXmAAAAgAetugAQFr')
  .then((response) => response.json());
await map.addLayer({
  id: 'streets',
  type: 'line',
  data: routes,
  stroke: '#3e6177',
  strokeWidth: 1,
  opacity: 0.7,
});

await map.addLayer({
  id: 'trips',
  type: 'trips',
  data: tableFromGeoJSON(routes),
  currentTime: 540,
  speed: 18,
  strokeWidth: 4,
  stroke: '#ffd178',
  trailDuration: 140,
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'early',
      label: 'Pause at 9 minutes',
      icon: '9 min',
      onClick: ({ map }) => map.updateLayer('trips', { currentTime: 540 }),
    },
    {
      id: 'later',
      label: 'Pause at 20 minutes',
      icon: '20 min',
      onClick: ({ map }) => map.updateLayer('trips', { currentTime: 1200 }),
    },
    {
      id: 'play',
      label: 'Play loop',
      icon: 'Play',
      onClick: ({ map }) => map.updateLayer('trips', { currentTime: undefined }),
    },
  ],
});
```
