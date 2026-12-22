# Fly from the globe to Chamonix

Fly between the globe and the city map with elevation tiles, ground and aerial routes, and a valley overlay.

Category: Map scenes
Run online: https://l7.antv.vision/examples/globe-to-city/

```js
import { Map } from '@antv/l7';

const city = [6.8694, 45.9237];
const globe = { projection: 'globe', longitude: 12, latitude: 42, zoom: 0 };
const valley = [
  [6.843, 45.909], [6.853, 45.902], [6.884, 45.923],
  [6.884, 45.934], [6.872, 45.928], [6.843, 45.909],
];
const route = [
  [6.839, 45.905], [6.849, 45.911], [6.858, 45.915],
  [6.862, 45.922], city, [6.883, 45.934], [6.899, 45.947],
];
const data = (type, coordinates) => ({
  type: 'FeatureCollection',
  features: [{ type: 'Feature', geometry: { type, coordinates } }],
});
const map = new Map({
  container: 'map',
  map: { type: 'globe', center: [globe.longitude, globe.latitude], zoom: globe.zoom },
});

await map.addLayer({
  id: 'world-overview',
  type: 'raster-tile',
  // Natural Earth land rendered as one zoom-0 Web Mercator tile.
  data: 'https://mdn.alipayobjects.com/afts/file/sp6ZTYa8ggMAAAAARXAAAAgAetugAQFr' + '#{z}/{x}/{y}',
  maxTileZoom: 0,
});
await map.addLayer({
  id: 'satellite-terrain',
  type: 'terrain-tile',
  // Mapzen Terrarium RGB tiles that encode terrain elevation.
  data: 'https://elevation-tiles-prod.s3.amazonaws.com/terrarium/{z}/{x}/{y}.png',
  // Shipxy maritime chart raster tiles.
  image: 'https://gdtc.shipxy.com/tile.g?l=en&m=d&z={z}&x={x}&y={y}',
  depthWrite: false,
});
await map.addLayer({
  id: 'valley', type: 'polygon', data: data('Polygon', [valley]),
  fill: '#7bf0d0', stroke: '#a5fff1', strokeWidth: 1, opacity: 0.38,
});
await map.addLayer({
  id: 'valley-route', type: 'line', data: data('LineString', route),
  stroke: '#ffdb82', strokeWidth: 3, lineCap: 'round', lineJoin: 'round',
});
await map.addLayer({
  id: 'aerial-route', type: 'arc', data: data('LineString', [route[0], route.at(-1)]),
  arcHeight: 0.5, stroke: '#d1a5ff', strokeWidth: 3,
});
await map.addLayer({
  id: 'chamonix', type: 'point', data: data('Point', city),
  radius: 7, fill: '#fff2c8', strokeWidth: 2, stroke: '#563719',
});

const zh = document.documentElement.lang.startsWith('zh');
const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 2600;
await map.addComponent({
  id: 'flight',
  type: 'control',
  position: 'top-right',
  offsetX: -12,
  offsetY: 12,
  buttons: [
    {
      id: 'city',
      label: zh ? '飞到霞慕尼' : 'Fly to Chamonix',
      icon: zh ? '城市' : 'City',
      onClick: () => map.flyTo({ projection: 'mercator', longitude: city[0], latitude: city[1], zoom: 12.2, pitch: 40, duration }),
    },
    {
      id: 'earth',
      label: zh ? '返回地球' : 'Return to globe',
      icon: zh ? '地球' : 'Globe',
      onClick: () => map.flyTo({ ...globe, bearing: 0, pitch: 0, duration }),
    },
  ],
});
```
