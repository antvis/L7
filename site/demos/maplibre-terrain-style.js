import { Map } from '@antv/l7';

// Adapted from MapLibre GL JS Add a GeoJSON polygon: https://maplibre.org/maplibre-gl-js/docs/examples/add-a-geojson-polygon/

const style = document.createElement('link');
style.rel = 'stylesheet';
style.href = 'https://cdn.jsdelivr.net/npm/maplibre-gl@5.6.1/dist/maplibre-gl.css';
document.head.append(style);

const script = document.createElement('script');
script.src = 'https://cdn.jsdelivr.net/npm/maplibre-gl@5.6.1/dist/maplibre-gl.js';
await new Promise((resolve, reject) => {
  script.onload = resolve;
  script.onerror = reject;
  document.head.append(script);
});

const countries = await fetch('/example-data/countries.geojson').then((response) =>
  response.json(),
);
const rivers = await fetch('/example-data/rivers.geojson').then((response) => response.json());
const lakes = await fetch('/example-data/lakes.geojson').then((response) => response.json());

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.maplibregl.Map({
      container,
      center: [-93, 43],
      zoom: 3.6,
      style: {
        version: 8,
        sources: {
          countries: { type: 'geojson', data: countries },
          rivers: { type: 'geojson', data: rivers },
          lakes: { type: 'geojson', data: lakes },
        },
        layers: [
          { id: 'ocean', type: 'background', paint: { 'background-color': '#c4e2ee' } },
          { id: 'land', type: 'fill', source: 'countries', paint: { 'fill-color': '#d6dfba' } },
          { id: 'borders', type: 'line', source: 'countries', paint: { 'line-color': '#9fb98a' } },
          {
            id: 'rivers',
            type: 'line',
            source: 'rivers',
            paint: { 'line-color': '#c4e2ee', 'line-width': 1.8 },
          },
          { id: 'lakes', type: 'fill', source: 'lakes', paint: { 'fill-color': '#c4e2ee' } },
        ],
      },
    }),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  data: '/example-data/cities.geojson',
  getRadius: 3.4,
  getFillColor: '#254b61',
});
