# Clip satellite imagery to California

Use the state boundary to mask satellite imagery. Turn clipping off to see the full image.

Category: Layers
Run online: https://l7.antv.vision/examples/mask-california/

```js
import { Map } from '@antv/l7';

const container = document.getElementById('map');
const map = new Map({
  container,
  map: { type: 'none', backgroundColor: '#13283a' },
});
await map.ready;
map.fitBounds([[-124.6, 32.45], [-114.1, 42.05]], { padding: 38 });

// Reuse the same administrative boundaries for the base map, mask and outline.
const states = await fetch('https://mdn.alipayobjects.com/afts/file/8R98T7u2TpoAAAAARXAAAAgAetugAQFr')
  .then((response) => response.json());
const california = {
  type: 'FeatureCollection',
  features: states.features.filter(({ properties }) => properties.name === 'California'),
};

await map.addLayer({
  id: 'states', type: 'polygon', data: states,
  fill: '#253e4d', stroke: '#56707a', strokeWidth: 0.8,
});

const endpoint = 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/wmts.cgi';
const params = new URLSearchParams({
  SERVICE: 'WMTS',
  REQUEST: 'GetTile',
  VERSION: '1.0.0',
  LAYER: 'BlueMarble_ShadedRelief_Bathymetry',
  STYLE: 'default',
  FORMAT: 'image/jpeg',
  TILEMATRIXSET: 'GoogleMapsCompatible_Level8',
});
await map.addLayer({
  id: 'satellite', type: 'raster-tile',
  data: `${endpoint}?${params}&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}`,
  maxTileZoom: 8,
});

await map.addLayer({
  id: 'california-mask', type: 'mask', data: california,
  targetLayerIds: ['satellite'], clipMode: 'inside',
});
await map.addLayer({
  id: 'california-outline', type: 'polygon', data: california,
  fill: '#00000000', stroke: '#e2eed4', strokeWidth: 1.4,
});

const toggle = document.createElement('button');
toggle.type = 'button';
toggle.textContent = 'Clip to California';
toggle.setAttribute('aria-pressed', 'true');
toggle.style.cssText = 'position:absolute;z-index:3;top:12px;left:12px;padding:7px 11px;border:1px solid #78988d;border-radius:5px;background:#dbeed8;color:#173142;font:13px system-ui;cursor:pointer';
toggle.addEventListener('click', async () => {
  const visible = toggle.getAttribute('aria-pressed') !== 'true';
  toggle.disabled = true;
  try {
    await map.updateLayer('california-mask', { visible });
    toggle.setAttribute('aria-pressed', String(visible));
    toggle.style.background = visible ? '#dbeed8' : '#172e3f';
    toggle.style.color = visible ? '#173142' : '#e2eed4';
  } finally {
    toggle.disabled = false;
  }
});
container.append(toggle);
```
