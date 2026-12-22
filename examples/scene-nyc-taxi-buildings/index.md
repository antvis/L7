# NYC taxi trails and 3D buildings

Load 3D building tiles across New York and the New Jersey waterfront and animate 10,000 taxi tracks through the streets using 996 original trips and staggered replays.

Category: Map scenes
Run online: https://l7.antv.vision/examples/scene-nyc-taxi-buildings/

```js
import { Map, tableFromGeoJSON } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Taxi routes from the deck.gl Trips example and building tiles from OpenFreeMap.
const buildingHeight = ['coalesce', ['get', 'render_height'], ['get', 'height'], 6];
const buildingPaint = {
  'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0],
  'fill-extrusion-height': buildingHeight,
  'fill-extrusion-color': [
    'interpolate', ['linear'], buildingHeight,
    6, '#526d82',
    35, '#7092a6',
    100, '#96b5c7',
    230, '#c4d8df',
  ],
};

const mapOptions = {
  center: [-74.004, 40.715],
  zoom: 14.1,
  bearing: -32,
  pitch: 54,
  minZoom: 6,
  maxPitch: 55,
  renderWorldCopies: false,
};
const container = document.getElementById('map');
const basemap = new MapLibreMap({
  ...mapOptions,
  container,
  attributionControl: false,
  style: {
    version: 8,
    sources: {
      streets: {
        type: 'raster',
        // Esri World Dark Gray Base raster tiles.
        tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}'],
        tileSize: 256,
        maxzoom: 20,
      },
    },
    layers: [{
      id: 'streets',
      type: 'raster',
      source: 'streets',
      paint: { 'raster-brightness-max': 0.60 },
    }],
  },
});
const map = new Map({ map: basemap });

// Draw the building silhouettes over the ground-level trips.
const buildingContainer = document.createElement('div');
buildingContainer.style.cssText = 'position:absolute;inset:0;z-index:3;pointer-events:none;';
container.appendChild(buildingContainer);
const buildingMap = new MapLibreMap({
  ...mapOptions,
  container: buildingContainer,
  interactive: false,
  trackResize: false,
  attributionControl: {
    customAttribution: 'Esri, HERE, Garmin, © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>, and the GIS user community',
  },
  style: {
    version: 8,
    light: { anchor: 'map', color: '#fff7eb', intensity: 0.55, position: [1.15, 195, 42] },
    sources: {
      'buildings-overview': {
        type: 'geojson',
        // Overture Maps building footprints and heights for Manhattan.
        data: 'https://mdn.alipayobjects.com/afts/file/1cEsQbgo4WIAAAAAgDAAAAgAetugAQFr',
        attribution: 'Overture Maps, © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
      },
      // OpenFreeMap vector tile source for building footprints.
      buildings: { type: 'vector', url: 'https://tiles.openfreemap.org/planet' },
    },
    layers: [{
      id: 'buildings',
      type: 'fill-extrusion',
      source: 'buildings',
      'source-layer': 'building',
      minzoom: 14,
      filter: ['!', ['has', 'hide_3d']],
      paint: buildingPaint,
    }, {
      // Keep the Manhattan overview until the detailed tiles at zoom 14.
      id: 'buildings-overview',
      type: 'fill-extrusion',
      source: 'buildings-overview',
      minzoom: 11,
      maxzoom: 14,
      paint: buildingPaint,
    }],
  },
});
basemap.on('move', () => buildingMap.jumpTo({
  center: basemap.getCenter(),
  zoom: basemap.getZoom(),
  bearing: basemap.getBearing(),
  pitch: basemap.getPitch(),
  padding: basemap.getPadding(),
}));
basemap.on('resize', () => buildingMap.resize());

// Sample NYC taxi trips with timestamped coordinates from the deck.gl dataset.
const tripResponse = await fetch('https://cdn.jsdelivr.net/gh/visgl/deck.gl-data@f530d039269d28b5570113946f809e29d31a8242/examples/trips/trips-v7.json');
if (!tripResponse.ok) throw new Error('Failed to load the NYC taxi trips');
const trips = (await tripResponse.json()).map(({ vendor, path, timestamps }) => ({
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
  strokeWidth: 1.45,
  opacity: 0.9,
  trailDuration: 155,
});

const heads = await map.addLayer({
  id: 'heads',
  type: 'trips',
  data,
  currentTime: startTime,
  stroke: ({ properties }) => properties.vendor === 0 ? '#fff0ac' : '#d7faff',
  strokeWidth: 2.8,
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
```
