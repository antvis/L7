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

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.maplibregl.Map({
      container,
      center: [14, 48],
      zoom: 3.05,
      style: {
        version: 8,
        sources: {
          countries: { type: 'geojson', data: countries },
        },
        layers: [
          { id: 'ocean', type: 'background', paint: { 'background-color': '#e8f4f5' } },
          { id: 'land', type: 'fill', source: 'countries', paint: { 'fill-color': '#b2d4cc' } },
          { id: 'borders', type: 'line', source: 'countries', paint: { 'line-color': '#70aba0' } },
        ],
      },
    }),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  data: '/example-data/cities.geojson',
  getRadius: 3.4,
  getFillColor: '#a53f43',
});
