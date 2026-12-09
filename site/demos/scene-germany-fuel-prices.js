import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const [{ features }, prices] = await Promise.all([
  fetch('/example-data/germany-postal-regions.geojson').then((response) => response.json()),
  fetch('/example-data/germany-fuel-prices.json').then((response) => response.json()),
]);
const dates = Object.keys(prices).sort();
const colors = ['#327449', '#a7cb7b', '#f4ecb7', '#f49b55', '#c63b24'];
const zh = document.documentElement.lang.startsWith('zh');
const text = zh ? {
  title: '德国油价区域差异', units: '相对当日全国均值 · 欧分 / 升',
  sample: '模拟数据', play: '播放', pause: '暂停', area: '邮编区',
} : {
  title: 'Regional fuel price differences', units: 'From the daily national average · euro cents / litre',
  sample: 'Simulated data', play: 'Play', pause: 'Pause', area: 'Postal area',
};
const dateFormat = new Intl.DateTimeFormat(zh ? 'zh-CN' : 'en-GB', {
  dateStyle: 'medium', timeZone: 'UTC',
});
const formatPrice = new Intl.NumberFormat(zh ? 'zh-CN' : 'en-GB', {
  minimumFractionDigits: 1, maximumFractionDigits: 1, signDisplay: 'exceptZero',
});

const root = document.getElementById('map');
root.innerHTML = `
  <style>
    .fuel-scene { position: relative; height: 100%;
      background: #f7f8f5; color: #20332a; font: 13px/1.35 system-ui, sans-serif; }
    .fuel-map { height: 100%; }
    .fuel-map .maplibregl-ctrl-bottom-right { left: 62px; }
    .fuel-note, .fuel-legend { position: absolute; z-index: 3; top: 10px; pointer-events: none;
      box-sizing: border-box; padding: 6px 8px; border-radius: 5px; background: #fffffff2; }
    .fuel-note { left: 10px; max-width: calc(100% - 118px); }
    .fuel-note p { margin: 2px 0 0; color: #455e50; font-size: 12px; }
    .fuel-note time { font-weight: 650; font-variant-numeric: tabular-nums; }
    .fuel-note output:not(:empty) { display: block; margin-top: 2px; }
    .fuel-legend { right: 10px; width: 88px; font-size: 11px; }
    .fuel-legend i { display: block; height: 6px; background: linear-gradient(90deg, ${colors.join(', ')}); }
    .fuel-legend span { display: flex; justify-content: space-between; }
    @media (pointer: coarse) { .fuel-map .l7-control-button { min-width: 44px; height: 44px; } }
  </style>
  <section class="fuel-scene" aria-label="${text.title}">
    <div class="fuel-map"></div>
    <div class="fuel-note">
      <time></time> &middot; ${text.sample}
      <p>${text.units}</p><output></output>
    </div>
    <div class="fuel-legend" aria-label="${text.units}: -7 to +7">
      <i aria-hidden="true"></i><span><b>&minus;7</b><b>0</b><b>+7</b></span>
    </div>
  </section>`;

const map = new Map({
  container: root.querySelector('.fuel-map'),
  map: (container) => new MapLibreMap({
    container, style: 'https://tiles.openfreemap.org/styles/positron',
    bounds: [[5.85, 47.25], [15.08, 55.08]],
    fitBoundsOptions: { padding: { top: 70, right: 18, bottom: 62, left: 18 } },
    renderWorldCopies: false, maxPitch: 0, scrollZoom: false,
  }),
});
const dateLabel = root.querySelector('time');
const readout = root.querySelector('output');
let day = 0;
let selectedArea;
let updating = false;
let timer;

const frame = (date) => ({
  type: 'FeatureCollection',
  features: features.map(({ geometry, properties: { postal } }) => ({
    type: 'Feature', geometry, properties: { postal, difference: prices[date][postal] },
  })),
});

function updateReadout() {
  const date = dates[day];
  dateLabel.dateTime = date;
  dateLabel.textContent = dateFormat.format(new Date(date));
  readout.textContent = selectedArea ? `${text.area} ${selectedArea} · ${formatPrice.format(prices[date][selectedArea])}` : '';
}

await map.addLayer({
  id: 'fuel-prices', type: 'polygon', data: frame(dates[day]), opacity: 0.78,
  getFillColor: { field: 'difference', scale: { type: 'linear', domain: [-7, 7], range: colors, clamp: true } },
  onClick: ({ properties: { postal } }) => {
    selectedArea = selectedArea === postal ? undefined : postal;
    updateReadout();
  },
});
updateReadout();

async function advance() {
  if (updating) return;
  updating = true;
  try {
    const next = (day + 1) % dates.length;
    await map.setData('fuel-prices', frame(dates[next]));
    day = next;
    updateReadout();
    if (day === dates.length - 1) setPlaying(false);
  } finally {
    updating = false;
  }
}

function setPlaying(playing) {
  clearInterval(timer);
  timer = playing ? setInterval(advance, 650) : undefined;
  void map.updateComponent('playback', { buttons: [playbackButton(playing)] });
  if (playing && day === dates.length - 1) void advance();
}

const playbackButton = (playing) => ({
  id: 'play-toggle', label: playing ? text.pause : text.play,
  icon: playing ? '\u2161' : '\u25b6', onClick: () => setPlaying(!playing),
});
await map.addComponent({
  id: 'playback', type: 'control', position: 'bottom-left', offsetX: 10, offsetY: -10,
  buttons: [playbackButton(false)],
});
