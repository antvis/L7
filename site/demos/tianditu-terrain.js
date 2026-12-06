import { Map, tdtStyle } from '@antv/l7';

// Browser demo token from L7 2.x: https://github.com/antvis/L7/blob/master/site/examples/tile/basemap/demo/wmts.ts
const token = 'b72aa81ac2b3cae941d1eb213499e15e';

const css = document.createElement('link');
css.rel = 'stylesheet';
css.href = 'https://cdn.jsdelivr.net/npm/maplibre-gl@5.6.1/dist/maplibre-gl.css';
document.head.append(css);

const script = document.createElement('script');
script.src = 'https://cdn.jsdelivr.net/npm/maplibre-gl@5.6.1/dist/maplibre-gl.js';
await new Promise((resolve, reject) => {
  script.onload = resolve;
  script.onerror = () => reject(new Error('Could not load MapLibre GL JS.'));
  document.head.append(script);
});

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.maplibregl.Map({
      container,
      center: [116.4, 37],
      zoom: 3.5,
      style: tdtStyle(token, 'terrain'),
    }),
});

await map.addLayer({
  id: 'cities',
  type: 'point',
  data: '/example-data/cities.geojson',
  getRadius: 3,
  getFillColor: '#723e56',
});
