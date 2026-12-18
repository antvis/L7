import { Map, tableFromGeoJSON } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Adapted from deck.gl TripsLayer: https://deck.gl/docs/api-reference/geo-layers/trips-layer

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-73.984, 40.734],
      zoom: 12.05,
      bearing: -23,
      pitch: 33,
      minZoom: 6,
      maxPitch: 55,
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

// Sample NYC taxi trips with timestamped coordinates from the deck.gl dataset.
const response = await fetch('https://cdn.jsdelivr.net/gh/visgl/deck.gl-data@f530d039269d28b5570113946f809e29d31a8242/examples/trips/trips-v7.json');
const trips = (await response.json()).map(({ vendor, path, timestamps }) => ({
  type: 'Feature',
  properties: { vendor, timestamps },
  geometry: { type: 'LineString', coordinates: path },
}));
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
const trails = await map.addLayer({
  id: 'trails',
  type: 'trips',
  data,
  currentTime: startTime,
  stroke: ({ properties }) => properties.vendor === 0 ? '#ff8a32' : '#31c9f4',
  strokeWidth: 1.25,
  opacity: 0.9,
  trailDuration: 155,
});

const heads = await map.addLayer({
  id: 'heads',
  type: 'trips',
  data,
  currentTime: startTime,
  stroke: ({ properties }) => properties.vendor === 0 ? '#fff0ac' : '#d7faff',
  strokeWidth: 2.55,
  trailDuration: 13,
});

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const startedAt = performance.now();
  function animate(now) {
    const time = minTime + (startTime - minTime + (now - startedAt) * 0.058) % loopDuration;
    trails.setTime(time);
    heads.setTime(time);
    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
}
