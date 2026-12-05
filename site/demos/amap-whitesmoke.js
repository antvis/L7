import { Map } from '@antv/l7';

// AMap JS API setup: https://lbs.amap.com/api/javascript-api-v2/guide/abc/quickstart

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [113.9878, 22.5078], zoom: 4.1, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#cbd8d4',
});

await map.addLayer({
  id: 'point',
  type: 'point',
  data: '/example-data/cities.geojson',
  getRadius: 4,
  getFillColor: '#567a68',
});

const form = document.createElement('form');
form.style.cssText =
  'position:absolute;z-index:2;top:12px;left:12px;display:grid;gap:8px;padding:12px;background:#fff;border-radius:8px;font:14px system-ui';
form.innerHTML = `
  <label>AMap Web key <input name="key" required autocomplete="off"></label>
  <label>Security code <input name="security" required autocomplete="off" type="password"></label>
  <button type="button">Load AMap</button>
  <output></output>
`;
form.addEventListener('pointerdown', (event) => event.stopPropagation());
map.getContainer().append(form);

form.querySelector('button').onclick = async () => {
  if (!form.reportValidity()) return;
  const { key, security } = Object.fromEntries(new FormData(form));
  const output = form.querySelector('output');
  const button = form.querySelector('button');
  button.disabled = true;
  output.textContent = 'Loading…';
  const sdk = document.createElement('script');
  const target = document.createElement('div');
  target.style.cssText = 'position:absolute;inset:0';

  try {
    window._AMapSecurityConfig = { securityJsCode: security };
    sdk.src = `https://webapi.amap.com/maps?v=2.0&key=${encodeURIComponent(key)}`;
    await new Promise((resolve, reject) => {
      sdk.onload = resolve;
      sdk.onerror = reject;
      document.head.append(sdk);
    });

    map.getContainer().append(target);
    const preview = new Map({
      container: target,
      map: (container) =>
        new window.AMap.Map(container, {
          center: [113.9878, 22.5078],
          zoom: 12,
          mapStyle: 'amap://styles/whitesmoke',
        }),
    });
    await preview.addComponent({
      id: 'navigation',
      type: 'control',
      offsetX: -12,
      offsetY: 12,
    });
    map.destroy();
    form.remove();
  } catch {
    sdk.remove();
    target.remove();
    output.textContent = 'Could not load AMap. Check your key and security code.';
    button.disabled = false;
  }
};
