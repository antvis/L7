# Fly from the globe to the Forbidden City

Select Palace to fly from the satellite globe to an overhead view of the Forbidden City in Beijing.

Category: Map scenes
Run online: https://l7.antv.vision/examples/globe-to-city/

```js
import { Map } from '@antv/l7';

const palace = { projection: 'mercator', longitude: 116.3971, latitude: 39.918, zoom: 15, bearing: 0, pitch: 0 };
// Center the overview on the destination so the descent follows a single imagery corridor.
const globe = { ...palace, projection: 'globe', zoom: 0 };
const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 4000;
const flight = { ...palace, duration };

async function loadSatelliteTile({ z, x, y }, signal) {
  const response = await fetch(`https://g1.shipxy.com/tile.g?l=en&m=s&z=${z}&x=${x}&y=${y}`, { signal });
  if (!response.ok) throw new Error(`Shipxy satellite tile ${z}/${x}/${y}: HTTP ${response.status}`);
  return createImageBitmap(await response.blob());
}

async function loadOverview(signal) {
  // Shipxy starts at zoom 1. Compose a same-source fallback for the whole globe.
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 512;
  const context = canvas.getContext('2d');
  await Promise.all([0, 1, 2, 3].map(async (index) => {
    const x = index % 2;
    const y = Math.floor(index / 2);
    const image = await loadSatelliteTile({ z: 1, x, y }, signal);
    try {
      context.drawImage(image, x * 256, y * 256, 256, 256);
    } finally {
      image.close();
    }
  }));
  return canvas;
}

const overview = await loadOverview(AbortSignal.timeout(5000)).catch(() => null);
const map = new Map({
  container: 'map',
  map: { type: 'globe', center: [globe.longitude, globe.latitude], zoom: globe.zoom },
});

await map.addLayer({
  id: 'shipxy-satellite',
  type: 'raster-tile',
  maxTileZoom: 18,
  maxCacheSize: 256,
  data: async (tile, signal) => {
    if (tile.z > 0) return loadSatelliteTile(tile, signal);
    return createImageBitmap(overview ?? await loadOverview(signal));
  },
});
void map.flyTo({ ...flight, preloadOnly: true });

await map.addComponent({
  id: 'flight',
  type: 'control',
  position: 'top-right',
  offsetX: -12,
  offsetY: 12,
  buttons: [
    {
      id: 'palace',
      label: 'Fly to the Forbidden City',
      icon: 'Palace',
      onClick: async () => {
        if (map.getProjection() === 'globe') {
          const { longitude, latitude, pitch } = map.getCamera();
          if (pitch > 0 || Math.hypot(longitude - palace.longitude, latitude - palace.latitude) > 0.01) {
            const centered = await map.flyTo({
              longitude: palace.longitude, latitude: palace.latitude, pitch: 0, duration: Math.min(800, duration),
            });
            if (!centered) return;
          }
        }
        return map.flyTo(flight);
      },
    },
    {
      id: 'earth',
      label: 'Return to globe',
      icon: 'Globe',
      onClick: async () => {
        if (map.getProjection() === 'mercator' && map.getPitch() > 0) {
          const leveled = await map.flyTo({ pitch: 0, duration: Math.min(450, duration) });
          if (!leveled) return;
        }
        return map.flyTo({ ...globe, duration });
      },
    },
  ],
});
```
