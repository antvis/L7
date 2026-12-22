import { Map } from '@antv/l7';

const [{ features }, prices] = await Promise.all([
  // German postal boundaries merged by two-digit postal prefix.
  fetch('https://mdn.alipayobjects.com/afts/file/xDVQTLur70kAAAAAbBAAAAgAetugAQFr').then((response) => response.json()),
  // Simulated daily fuel price differences by German postal region.
  fetch('https://mdn.alipayobjects.com/afts/file/mhRTQp8g7asAAAAAQTAAAAgAetugAQFr').then((response) => response.json()),
]);
const dates = Object.keys(prices).sort();
const colors = ['#327449', '#a7cb7b', '#f4ecb7', '#f49b55', '#c63b24'];
// Major German cities from the GeoNames snapshot used by the examples.
const cities = [
  ['Berlin', '柏林', [13.4105, 52.5244]],
  ['Hamburg', '汉堡', [9.993, 53.5507]],
  ['Munich', '慕尼黑', [11.5755, 48.1374]],
  ['Cologne', '科隆', [6.95, 50.9333]],
  ['Frankfurt', '法兰克福', [8.6842, 50.1155]],
  ['Stuttgart', '斯图加特', [9.177, 48.7823]],
  ['Dresden', '德累斯顿', [13.7383, 51.0509]],
  ['Bremen', '不来梅', [8.8072, 53.0758]],
  ['Hanover', '汉诺威', [9.7332, 52.3705]],
  ['Nuremberg', '纽伦堡', [11.0775, 49.4542]],
  ['Leipzig', '莱比锡', [12.3713, 51.3396]],
];
const zh = document.documentElement.lang.startsWith('zh');
const text = zh ? {
  units: '相对当日全国均值 · 欧分 / 升', sample: '模拟数据', area: '邮编区', priceUnit: '欧分 / 升',
} : {
  units: 'From the daily national average · euro cents / litre', sample: 'Simulated data', area: 'Postal area', priceUnit: 'euro cents / litre',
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
    .fuel-note { position: absolute; z-index: 3; top: 10px; left: 10px; pointer-events: none;
      padding: 4px 6px; background: white; font: 12px system-ui; max-width: calc(100% - 20px); }
  </style>
  <div class="fuel-note"><time></time> &middot; ${text.sample}<br>${text.units}</div>`;

const dateLabel = container.querySelector('time');
const readout = document.createElement('span');
let day = 0;
let selectedArea;

const map = new Map({
  container,
  onClick: ({ coordinate, pickInfo }) => {
    const postal = pickInfo?.layer.id === 'fuel-prices' ? pickInfo.properties?.postal : undefined;
    if (postal == null || !coordinate) {
      if (selectedArea == null) return;
      selectedArea = undefined;
      void map.updateComponent('fuel-details', { visible: false });
      return;
    }
    selectedArea = postal;
    updateReadout();
    void map.updateComponent('fuel-details', { coordinates: coordinate, visible: true });
  },
  map: (container) =>
    new window.AMap.Map(container, {
      center: [10.465, 51.165],
      viewMode: '2D',
      scrollWheel: false,
      zoom: 6,
      mapStyle: 'amap://styles/whitesmoke',
      showLabel: false,
    }),
});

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
  if (selectedArea != null) {
    readout.textContent = `${text.area} ${selectedArea} · ${formatPrice.format(prices[date][selectedArea])} ${text.priceUnit}`;
  }
}

await map.addComponent({
  id: 'fuel-details', type: 'popup', coordinates: [0, 0], content: readout,
  visible: false, closeButton: false, interactive: false, offsetY: -10,
});
await map.addLayer({
  id: 'fuel-prices', type: 'polygon', data: frame(dates[day]), opacity: 0.78,
  pickable: true,
  fill: { field: 'difference', scale: { type: 'linear', domain: [-7, 7], range: colors, clamp: true } },
  stroke: '#575247', strokeWidth: 0.8,
});
await map.addLayer({
  id: 'city-labels', type: 'text',
  data: {
    type: 'FeatureCollection',
    features: cities.map(([name, nameZh, coordinates]) => ({
      type: 'Feature', properties: { name: zh ? nameZh : name }, geometry: { type: 'Point', coordinates },
    })),
  },
  text: { field: 'name' }, fontSize: 12, fontWeight: '600',
  fill: '#292d31', haloColor: '#ffffff', collision: true,
});
await map.addComponent({
  id: 'navigation', type: 'control', position: 'top-right', offsetX: -12, offsetY: 12,
  buttons: ['zoom-in', 'zoom-out', 'reset-view'],
});
// Use the L7 camera so wheel zoom also works in the embedded preview.
container.addEventListener('wheel', (event) => {
  if (!event.deltaY) return;
  event.preventDefault();
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? container.clientHeight : 1;
  map.setZoom(map.getZoom() - event.deltaY * unit * 0.002);
}, { passive: false });
updateReadout();

async function advance() {
  day = (day + 1) % dates.length;
  await map.setData('fuel-prices', frame(dates[day]));
  updateReadout();
  setTimeout(advance, 650);
}
setTimeout(advance, 650);
