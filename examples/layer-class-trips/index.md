# Pause and resume trip playback

Use updateLayer to switch between a fixed timestamp and looping playback.

Category: Layers
Run online: https://l7.antv.vision/examples/layer-class-trips/

```js
import { Map, tableFromGeoJSON } from '@antv/l7';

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

const trips = await fetch(data).then((response) => response.json());

await map.addLayer({
  id: 'playback',
  type: 'trips',
  data: tableFromGeoJSON(trips),
  stroke: '#bbabff',
  strokeWidth: 3.6,
  trailDuration: 95,
  currentTime: 520,
  speed: 18,
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'freeze',
      label: 'Freeze at 9 minutes',
      icon: 'Freeze',
      onClick: () => map.updateLayer('playback', { currentTime: 540 }),
    },
    { id: 'play', label: 'Play', icon: 'Play', onClick: () => map.updateLayer('playback', { currentTime: undefined }) },
  ],
});
```
