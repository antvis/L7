# Global wind particles

Explore a historical NCEP 10 m wind snapshot. Switch between particles and fading trails, and adjust the playback speed.

Category: Layers
Run online: https://l7.antv.vision/examples/wind-global/

```js
import { Map } from '@antv/l7';

const url = 'https://mdn.alipayobjects.com/afts/file/Br_GSpP08AkAAAAAa6AAAAgAetugAQFr';
const response = await fetch(url);
if (!response.ok) throw new Error(`Wind data request failed (${response.status})`);
const records = await response.json();
const eastward = records.find(({ header }) => header.parameterNumber === 2);
const northward = records.find(({ header }) => header.parameterNumber === 3);
const { nx, la1, dx, dy, refTime } = eastward.header;

// The source grid runs east from 0° and south from 90°. Read it in map order,
// repeating the date-line sample at both world edges.
const latitudeLimit = 85;
const firstRow = (la1 - latitudeLimit) / dy;
const height = latitudeLimit * 2 / dy + 1;
const width = nx + 1;
const speed = new Float32Array(width * height);
const features = [];
for (let row = 0; row < height; row++) {
  const latitude = la1 - (firstRow + row) * dy;
  for (let column = 0; column < width; column++) {
    const longitude = -180 + column * dx;
    const index = (firstRow + row) * nx + (column + nx / 2) % nx;
    const u = eastward.data[index];
    const v = northward.data[index];
    speed[row * width + column] = Math.hypot(u, v);
    features.push({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [longitude, latitude] },
      properties: { u, v },
    });
  }
}

const container = document.getElementById('map');
const zoom = Math.log2(container.clientWidth / 512);
const map = new Map({
  container,
  map: {
    type: 'none', center: [0, 7], zoom,
    wrapLongitude: false, backgroundColor: '#101a2c',
  },
  minZoom: zoom,
  maxZoom: zoom + 2,
  maxBounds: [[-180, -latitudeLimit], [180, latitudeLimit]],
});

const colorRamp = ['#121e34', '#1a3652', '#23586b', '#287572', '#6a8c72', '#b19c64'];
await map.addLayer({
  id: 'wind-speed', type: 'cog',
  data: { bounds: [-180, -latitudeLimit, 180, latitudeLimit], width, height, bands: [speed] },
  analysis: { operation: 'band', bands: [0], domain: [0, 25], colorRamp },
});

await map.addLayer({
  id: 'land', type: 'polygon',
  data: 'https://mdn.alipayobjects.com/afts/file/uUusRYAQqGUAAAAAR6AAAAgAetugAQFr',
  fill: '#10182a38', stroke: '#94afcb70', strokeWidth: 0.65,
});

const speedFactor = 60_000;
const trailLengthPixels = 36;
await map.addLayer({
  id: 'wind', type: 'wind',
  data: { type: 'FeatureCollection', features },
  stroke: '#e9fff8', strokeWidth: 2, opacity: 0.76,
  particleCount: 6000, trailLengthPixels, speedFactor,
});

const panel = document.createElement('div');
panel.style.cssText = 'position:absolute;z-index:2;left:14px;padding:9px 12px;border:1px solid #adc8e133;border-radius:7px;background:#0d182be8;color:#e5f1fe;font:12px system-ui;pointer-events:none';
const title = panel.cloneNode();
title.style.top = '14px';
const utc = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC',
}).format(new Date(refTime));
title.innerHTML = `<strong style="display:block;font-size:16px">Global wind at 10 m</strong><span style="color:#bdcce0">${utc} UTC</span>`;
const legend = panel;
legend.style.bottom = '14px';
legend.style.width = '158px';
legend.innerHTML = `Wind speed · m/s
  <div style="height:6px;border-radius:3px;margin:6px 0 4px;background:linear-gradient(to right,${colorRamp.join(',')})"></div>
  <div style="display:flex;justify-content:space-between"><span>0</span><span>5</span><span>10</span><span>15</span><span>20</span><span>25+</span></div>`;
container.append(title, legend);

const setSpeed = (value) => map.updateLayer('wind', { speedFactor: value });
await map.addComponent({
  id: 'speed', type: 'control', position: 'top-right', offsetX: -14, offsetY: 14,
  buttons: [
    { id: 'points', label: 'Show only moving particles', icon: 'Points', onClick: () => map.updateLayer('wind', { trailLengthPixels: 0 }) },
    { id: 'trails', label: 'Show fading particle trails', icon: 'Trails', onClick: () => map.updateLayer('wind', { trailLengthPixels }) },
    { id: 'slow', label: 'Slow the wind animation', icon: '0.5×', onClick: () => setSpeed(speedFactor / 2) },
    { id: 'normal', label: 'Restore the wind animation speed', icon: '1×', onClick: () => setSpeed(speedFactor) },
  ],
});
```
