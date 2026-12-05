import { Map, tdtStyle } from '@antv/l7';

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

const land = await fetch('/world-land.geojson').then((response) => response.json());

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.maplibregl.Map({
      container,
      center: [116.4, 37],
      zoom: 3.5,
      style: {
        version: 8,
        sources: { land: { type: 'geojson', data: land } },
        layers: [
          { id: 'water', type: 'background', paint: { 'background-color': '#dde9f1' } },
          { id: 'land', type: 'fill', source: 'land', paint: { 'fill-color': '#b4c6ac' } },
        ],
      },
    }),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  data: '/example-data/cities.geojson',
  getRadius: 3,
  getFillColor: '#723e56',
});

const form = document.createElement('form');
form.style.cssText =
  'position:absolute;z-index:2;top:12px;left:12px;display:flex;gap:8px;padding:12px;background:#fff;border-radius:8px;font:14px system-ui';
form.innerHTML =
  '<label>Tianditu token <input type="password" required autocomplete="off"></label><button type="button">Load map</button>';
form.addEventListener('pointerdown', (event) => event.stopPropagation());
map.getContainer().append(form);

form.querySelector('button').onclick = () => {
  if (!form.reportValidity()) return;
  map.instance.setStyle(tdtStyle(form.querySelector('input').value.trim(), 'terrain'));
};
