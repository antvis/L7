import { Map, tableFromGeoJSON } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Sample NYC taxi trips with timestamped coordinates from the deck.gl dataset.
const response = await fetch('https://cdn.jsdelivr.net/gh/visgl/deck.gl-data@f530d039269d28b5570113946f809e29d31a8242/examples/trips/trips-v7.json');
const trips = (await response.json()).map(({ vendor, path, timestamps }) => ({
  type: 'Feature',
  properties: { vendor, timestamps },
  geometry: { type: 'LineString', coordinates: path },
}));
const segments = [];
for (const { geometry: { coordinates } } of trips) {
  for (let index = 1; index < coordinates.length; index++) {
    const start = coordinates[index - 1];
    const end = coordinates[index];
    if (start[0] !== end[0] || start[1] !== end[1]) segments.push([start, end]);
  }
}

// Interpolate within each trip segment to render 100,000 points from the GPS tracks.
const pointCount = 100_000;
const features = segments.flatMap(([[x0, y0], [x1, y1]], index) => {
  const count = Math.floor((index + 1) * pointCount / segments.length)
    - Math.floor(index * pointCount / segments.length);
  return Array.from({ length: count }, (_, sample) => {
    const t = sample / count;
    return {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t] },
    };
  });
});
const points = tableFromGeoJSON({ type: 'FeatureCollection', features });

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-73.974, 40.746],
      zoom: 11.65,
      minZoom: 6,
      renderWorldCopies: false,
      style: {
        version: 8,
        sources: {
          streets: {
            type: 'raster',
            // Esri World Dark Gray Base raster tiles.
            tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}'],
            tileSize: 256,
            maxzoom: 20,
            attribution: 'Esri, HERE, Garmin, © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>, and the GIS user community',
          },
        },
        layers: [{
          id: 'streets',
          type: 'raster',
          source: 'streets',
          paint: { 'raster-brightness-max': 0.60 },
        }],
      },
    }),
});

await map.addLayer({
  id: 'trail-points',
  type: 'point',
  data: points,
  radius: 0.55,
  fill: '#ffbd6f',
  opacity: 0.12,
});

// Start in the busiest part of the sample and wrap at the original playback bounds.
const startTime = 1120;
const timestamps = trips.flatMap(({ properties }) => properties.timestamps);
const minTime = Math.min(...timestamps);
const loopDuration = Math.max(...timestamps) - minTime;
// Spread the additional playbacks across the original time range.
const playbackCount = 10_000;
const replayCount = playbackCount - trips.length;
const staggeredTrips = Array.from({ length: replayCount }, (_, index) => {
  const trip = trips[index % trips.length];
  const times = trip.properties.timestamps;
  const duration = times[times.length - 1] - times[0];
  const offset = minTime + (index / replayCount) * (loopDuration - duration) - times[0];
  return {
    ...trip,
    properties: { ...trip.properties, timestamps: times.map((time) => time + offset) },
  };
});
const data = tableFromGeoJSON({
  type: 'FeatureCollection',
  features: [...trips, ...staggeredTrips],
});
const movingTrips = await map.addLayer({
  id: 'moving-trips',
  type: 'trips',
  data,
  currentTime: startTime,
  stroke: ({ properties }) => properties.vendor === 0 ? '#ff983e' : '#32cbe9',
  strokeWidth: 1.2,
  opacity: 0.86,
  trailDuration: 145,
});

const heads = await map.addLayer({
  id: 'heads',
  type: 'trips',
  data,
  currentTime: startTime,
  stroke: ({ properties }) => properties.vendor === 0 ? '#fff0ac' : '#d7faff',
  strokeWidth: 2.35,
  trailDuration: 13,
});

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const startedAt = performance.now();
  function animate(now) {
    const time = minTime + (startTime - minTime + (now - startedAt) * 0.058) % loopDuration;
    movingTrips.setTime(time);
    heads.setTime(time);
    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
}
