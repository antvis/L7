# Scrub taxi timestamps

Change playback time with map buttons to inspect different segments from the same data.

Category: Layers
Run online: https://l7.antv.vision/examples/trips-scrubber/

```js
import { Map } from '@antv/l7';

// Adapted from deck.gl TripsLayer: https://deck.gl/docs/api-reference/geo-layers/trips-layer

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-73.98, 40.73],
      zoom: 12.4,
      viewMode: '2D',
      zooms: [6, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

// Sampled NYC taxi routes from deck.gl with rebased timestamps.
const data = 'https://mdn.alipayobjects.com/afts/file/3Q6PQoaMyZcAAAAAXmAAAAgAetugAQFr';
await map.addLayer({
  id: 'streets',
  type: 'line',
  data,
  stroke: '#314561',
  strokeWidth: 1,
  opacity: 0.7,
});

await map.addLayer({
  id: 'trips',
  type: 'trips',
  data,
  currentTime: 540,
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
      label: '9 minutes',
      icon: '09 min',
      onClick: ({ map }) => map.updateLayer('trips', { currentTime: 540 }),
    },
    {
      id: 'later',
      label: '20 minutes',
      icon: '20 min',
      onClick: ({ map }) => map.updateLayer('trips', { currentTime: 1200 }),
    },
  ],
});
```
