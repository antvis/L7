# Typhoon Yagi track replay

Replay Typhoon Yagi in 2024 to see the storm center and maximum sustained wind along its historical track.

Category: Map scenes
Run online: https://l7.antv.vision/examples/scene-typhoon-yagi-replay/

```js
import { Map } from '@antv/l7';

// Load the AMap JS API before running outside the gallery.
// Typhoon Yagi track and interpolated playback frames aligned to AMap.
const { track, frames } = await fetch('https://mdn.alipayobjects.com/afts/file/xH6GQoQyW-sAAAAAQeAAAAgAetugAQFr').then((response) => response.json());
const last = frames.length - 1;
const zh = document.documentElement.lang.startsWith('zh');
const label = zh ? '最大持续风速（插值）' : 'Max sustained wind (interpolated)';
const format = new Intl.DateTimeFormat(zh ? 'zh-CN' : 'en-GB', {
  month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'UTC',
});
const container = document.getElementById('map');
container.innerHTML = `<div style="position:absolute;z-index:3;top:10px;left:10px;max-width:calc(100% - 32px);
  padding:4px 6px;background:white;font:12px system-ui;pointer-events:none">
  <time></time> &middot; ${label} <b></b></div>`;

const basemap = new window.AMap.Map(container, {
  center: [115, 17.5], zoom: 5, mapStyle: 'amap://styles/whitesmoke', viewMode: '2D',
});
const map = new Map({ map: basemap });
await map.ready;
map.fitBounds([[104.8, 13.0], [125.2, 21.4]], { padding: 30 });

await map.addLayer({
  id: 'track', type: 'line', data: { type: 'FeatureCollection', features: [track] },
  pickable: false, stroke: '#8499a0', strokeWidth: 1.5,
});

// Pad the time range without drawing another segment, so the tail never wraps into the future route.
const end = frames[last].coordinates;
const padding = { ...track, geometry: { type: 'LineString', coordinates: [end, end] },
  properties: { timestamps: [last, last * 2 + 1] } };
const trailData = { type: 'FeatureCollection', features: [track, padding] };
const trails = [];
for (const [id, getWidth, opacity] of [['glow', 13, 0.18], ['trail', 4.5, 1]]) {
  trails.push(await map.addLayer({
    id, type: 'trips', data: trailData, currentTime: 0, trailDuration: last, pickable: false,
    stroke: '#087b95', strokeWidth: getWidth, opacity,
  }));
}
const eye = (coordinates, phase) => ({
  type: 'FeatureCollection',
  features: [
    { radius: 9 + 14 * phase, alpha: 0.23 * (1 - phase) },
    { radius: 8, alpha: 0.25 }, { radius: 6.5, alpha: 1 }, { radius: 4.5, alpha: 1 },
  ].map((properties) => ({ type: 'Feature', geometry: { type: 'Point', coordinates }, properties })),
});
await map.addLayer({
  id: 'eye', type: 'point', data: eye(frames[0].coordinates, 0), pickable: false,
  radius: { field: 'radius' },
  fill: ({ index, properties: { alpha } }) => index === 2 ? '#fff' : [0.03, 0.5, 0.6, alpha],
});

const dateLabel = container.querySelector('time');
const windLabel = container.querySelector('b');
const frameMs = 38;
const loopMs = last * frameMs + 1000;
const start = performance.now();
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

async function play() {
  const elapsed = performance.now() - start;
  const index = Math.min(Math.floor((elapsed % loopMs) / frameMs), last);
  const { coordinates, time, wind } = frames[index];
  await map.setData('eye', eye(coordinates, reducedMotion ? 1 : (elapsed % 1500) / 1500));
  for (const trail of trails) trail.setTime(index);
  dateLabel.dateTime = time;
  dateLabel.textContent = `${format.format(new Date(time))} UTC`;
  windLabel.textContent = `${wind} kt`;
  setTimeout(play, 32);
}
void play();
```
