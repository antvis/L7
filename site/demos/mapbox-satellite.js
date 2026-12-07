import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Mapbox GL JS map styles: https://docs.mapbox.com/mapbox-gl-js/example/

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-122.403, 37.796],
      zoom: 6.5,
      renderWorldCopies: false,
      maxBounds: [[-128, 33], [-116, 43]],
      minZoom: 5,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/liberty',
    }),
});

const form = document.createElement('form');
form.style.cssText =
  'position:absolute;z-index:2;top:12px;left:12px;display:grid;gap:8px;padding:12px;background:#fff;border-radius:8px;font:14px system-ui';
form.innerHTML =
  '<label>Mapbox public token <input required autocomplete="off"></label><button type="button">Load map</button><output></output>';
form.addEventListener('pointerdown', (event) => event.stopPropagation());
map.getContainer().append(form);

form.querySelector('button').onclick = async () => {
  if (!form.reportValidity()) return;
  const button = form.querySelector('button');
  const output = form.querySelector('output');
  const accessToken = form.querySelector('input').value.trim();
  const target = document.createElement('div');
  target.style.cssText = 'position:absolute;inset:0';
  button.disabled = true;
  output.textContent = 'Loading…';

  try {
    const sdk = document.createElement('script');
    sdk.src = 'https://api.mapbox.com/mapbox-gl-js/v3.16.0/mapbox-gl.js';
    await new Promise((resolve, reject) => {
      sdk.onload = resolve;
      sdk.onerror = reject;
      document.head.append(sdk);
    });

    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'https://api.mapbox.com/mapbox-gl-js/v3.16.0/mapbox-gl.css';
    document.head.append(css);

    map.getContainer().append(target);
    const basemap = new window.mapboxgl.Map({
      container: target,
      accessToken,
      style: 'mapbox://styles/mapbox/satellite-streets-v12',
      center: [-122.403, 37.796],
      zoom: 11,
      pitch: 46,
      maxBounds: [[-128, 33], [-116, 43]],
      minZoom: 6,
      maxPitch: 46,
      projection: 'mercator',
      renderWorldCopies: false,
    });
    const preview = new Map({ map: basemap });
    await preview.ready;
    await preview.addComponent({ id: 'zoom', type: 'control' });
    map.destroy();
    map.instance.remove();
    form.remove();
  } catch {
    target.remove();
    output.textContent = 'Could not load Mapbox. Check the public token.';
    button.disabled = false;
  }
};
