# Sichuan–Yunnan earthquakes on the Tianditu SDK

Explore USGS earthquakes by magnitude and depth, filter by magnitude, and select native Tianditu markers for M7+ events.

Category: Basemaps
Run online: https://l7.antv.vision/examples/tianditu-sdk/

```js
import { Map } from '@antv/l7';

// 生产环境请切换为自己的天地图 JavaScript API 密钥。
const token = 'b72aa81ac2b3cae941d1eb213499e15e';
const T = window.T?.Map ? window.T : await new Promise((resolve, reject) => {
  const script = document.createElement('script');
  script.onload = () => {
    if (window.T?.Map) resolve(window.T);
    else reject(new Error('天地图 JavaScript API 初始化失败。'));
  };
  script.onerror = () => reject(new Error('天地图 JavaScript API 加载失败。'));
  script.src = `https://api.tianditu.gov.cn/api?v=4.0&tk=${token}`;
  document.head.append(script);
});

const container = document.getElementById('map');
const basemap = new T.Map(container);
basemap.centerAndZoom(new T.LngLat(102.3, 30.1), 6);
basemap.enableScrollWheelZoom();
const map = new Map({ map: basemap });

const colors = ['#e65a36', '#8a53be', '#156fa4'];
const depthBreaks = [20, 40];
const majorMagnitude = 7;

const panel = document.createElement('aside');
panel.innerHTML = `
  <style>
    .tianditu-quakes { position: absolute; z-index: 1000; top: 12px; left: 12px;
      padding: 12px 14px; border: 1px solid #e7e1d9; border-radius: 8px; background: #fffdfa;
      color: #25242b; box-shadow: 0 3px 14px #2b23331c; font: 12px/1.45 system-ui, sans-serif; }
    .tianditu-quakes strong { display: block; font-size: 16px; }
    .tianditu-quakes p { margin: 3px 0 8px; }
    .tianditu-quakes span, .tianditu-quakes a { color: #51505a; }
    .tianditu-quakes i { display: inline-block; width: 8px; height: 8px; margin-right: 4px;
      border-radius: 50%; }
    .tianditu-quakes label { display: block; margin-top: 8px; }
    .tianditu-quakes select { margin-left: 6px; }
  </style>
  <strong>川滇及周边地震</strong>
  <p><span>2000–2024 · </span><a href="https://earthquake.usgs.gov/" target="_blank" rel="noopener">USGS</a></p>
  <div>震源深度（km）</div>
  <div>
    <i style="background:${colors[0]}"></i>&lt;20
    &ensp;<i style="background:${colors[1]}"></i>20–&lt;40
    &ensp;<i style="background:${colors[2]}"></i>≥40
  </div>
  <p>圆大小表示震级 · 图钉标出 M7+</p>
  <label>最低震级<select disabled>
    <option value="4.5">M4.5</option>
    <option value="5.5">M5.5</option>
    <option value="6">M6.0</option>
  </select></label>
  <span role="status">正在加载地震数据…</span>`;
panel.className = 'tianditu-quakes';
container.append(panel);

const status = panel.querySelector('[role="status"]');
const minimum = panel.querySelector('select');
// USGS earthquake catalog, 2000–2024, M4.5+, within 97.5–107.5°E and 25.5–34.1°N.
const query = new URLSearchParams({
  format: 'geojson',
  starttime: '2000-01-01',
  endtime: '2025-01-01',
  minlatitude: '25.5',
  maxlatitude: '34.1',
  minlongitude: '97.5',
  maxlongitude: '107.5',
  minmagnitude: '4.5',
  eventtype: 'earthquake',
  orderby: 'time',
  limit: '1000',
});
const data = await fetch(`https://earthquake.usgs.gov/fdsnws/event/1/query?${query}`)
  .then((response) => {
    if (!response.ok) throw new Error(`USGS 请求失败（${response.status}）`);
    return response.json();
  })
  .catch((error) => {
    status.textContent = '地震数据加载失败。';
    throw error;
  });

const events = data.features
  .map(({ properties: { mag, place, time }, geometry: { coordinates: [lng, lat, depth] } }) => ({
    type: 'Feature',
    geometry: { type: 'Point', coordinates: [lng, lat] },
    properties: { mag, place, time, depth },
  }))
  .sort((a, b) => a.properties.mag - b.properties.mag);

const dateFormat = new Intl.DateTimeFormat('zh-CN', {
  dateStyle: 'medium', timeZone: 'Asia/Shanghai',
});
function showEarthquake(properties, coordinates) {
  const content = document.createElement('div');
  const heading = document.createElement('strong');
  const details = document.createElement('div');
  heading.textContent = `M${properties.mag.toFixed(1)} · ${properties.place}`;
  details.textContent = `${dateFormat.format(properties.time)}（北京时间） · 震源深度 ${properties.depth.toFixed(1)} km`;
  content.append(heading, details);
  basemap.openInfoWindow(new T.InfoWindow(content), new T.LngLat(...coordinates));
}

const frame = (magnitude) => ({
  type: 'FeatureCollection',
  features: events.filter(({ properties }) => properties.mag >= magnitude),
});

await map.addLayer({
  id: 'earthquakes',
  type: 'point',
  data: frame(4.5),
  radius: { field: 'mag', scale: { type: 'linear', domain: [4.5, 8], range: [3, 17], clamp: true } },
  fill: { field: 'depth', scale: { type: 'threshold', domain: depthBreaks, range: colors } },
  opacity: 0.72,
  stroke: '#fff8ee',
  strokeWidth: 0.8,
  pickable: true,
  onClick: ({ coordinate, properties }) => {
    if (coordinate && properties) showEarthquake(properties, coordinate);
  },
});

for (const { geometry: { coordinates }, properties } of events) {
  if (properties.mag < majorMagnitude) continue;
  const title = `M${properties.mag.toFixed(1)} · ${properties.place}`;
  const marker = new T.Marker(new T.LngLat(...coordinates), { title });
  marker.addEventListener('click', () => showEarthquake(properties, coordinates));
  basemap.addOverLay(marker);
}

status.textContent = `共 ${events.length} 次地震`;
minimum.disabled = false;
minimum.addEventListener('change', async () => {
  const visible = frame(Number(minimum.value));
  basemap.closeInfoWindow();
  minimum.disabled = true;
  try {
    await map.setData('earthquakes', visible);
    status.textContent = `共 ${visible.features.length} 次地震`;
  } finally {
    minimum.disabled = false;
  }
});
```
