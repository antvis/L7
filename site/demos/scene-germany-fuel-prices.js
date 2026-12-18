import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const [{ features }, prices] = await Promise.all([
  // German postal boundaries merged by two-digit postal prefix.
  fetch('https://mdn.alipayobjects.com/afts/file/xDVQTLur70kAAAAAbBAAAAgAetugAQFr').then((response) => response.json()),
  // Simulated daily fuel price differences by German postal region.
  fetch('https://mdn.alipayobjects.com/afts/file/mhRTQp8g7asAAAAAQTAAAAgAetugAQFr').then((response) => response.json()),
]);
const dates = Object.keys(prices).sort();
const colors = ['#327449', '#a7cb7b', '#f4ecb7', '#f49b55', '#c63b24'];
const zh = document.documentElement.lang.startsWith('zh');
const text = zh ? {
  units: '相对当日全国均值 · 欧分 / 升', sample: '模拟数据', area: '邮编区',
} : {
  units: 'From the daily national average · euro cents / litre', sample: 'Simulated data', area: 'Postal area',
};
const dateFormat = new Intl.DateTimeFormat(zh ? 'zh-CN' : 'en-GB', {
  dateStyle: 'medium', timeZone: 'UTC',
});
const formatPrice = new Intl.NumberFormat(zh ? 'zh-CN' : 'en-GB', {
  minimumFractionDigits: 1, maximumFractionDigits: 1, signDisplay: 'exceptZero',
});

const container = document.getElementById('map');
container.innerHTML = `
  <style>
    .fuel-note, .fuel-legend { position: absolute; z-index: 3; top: 10px; pointer-events: none;
      padding: 4px 6px; background: white; font: 12px system-ui; }
    .fuel-note { left: 10px; max-width: calc(100% - 112px); }
    .fuel-legend { right: 10px; text-align: center; }
    .fuel-legend i { display: block; height: 4px; background: linear-gradient(90deg, ${colors.join(', ')}); }
  </style>
  <div class="fuel-note"><time></time> &middot; ${text.sample}<br>${text.units} <span></span></div>
  <div class="fuel-legend"><i aria-hidden="true"></i>&minus;7&nbsp; 0&nbsp; +7</div>`;

const map = new Map({
  container,
  map: (container) => new MapLibreMap({
    container, style: 'https://tiles.openfreemap.org/styles/positron',
    bounds: [[5.85, 47.25], [15.08, 55.08]],
    fitBoundsOptions: { padding: { top: 70, right: 18, bottom: 62, left: 18 } },
    renderWorldCopies: false, maxPitch: 0, scrollZoom: false,
  }),
});
const dateLabel = container.querySelector('time');
const readout = container.querySelector('.fuel-note span');
let day = 0;
let selectedArea;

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
  readout.textContent = selectedArea ? ` · ${text.area} ${selectedArea}: ${formatPrice.format(prices[date][selectedArea])}` : '';
}

await map.addLayer({
  id: 'fuel-prices', type: 'polygon', data: frame(dates[day]), opacity: 0.78,
  fill: { field: 'difference', scale: { type: 'linear', domain: [-7, 7], range: colors, clamp: true } },
  onClick: ({ properties: { postal } }) => {
    selectedArea = selectedArea === postal ? undefined : postal;
    updateReadout();
  },
});
updateReadout();

async function advance() {
  day = (day + 1) % dates.length;
  await map.setData('fuel-prices', frame(dates[day]));
  updateReadout();
  setTimeout(advance, 650);
}
setTimeout(advance, 650);
