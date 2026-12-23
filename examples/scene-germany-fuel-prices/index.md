# Germany fuel price replay

Replay simulated daily fuel price differences by two-digit postal area. Select an area to compare its price with the national average.

Category: Map scenes
Run online: https://l7.antv.vision/examples/scene-germany-fuel-prices/

```js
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
  ['Berlin', [13.4105, 52.5244]],
  ['Hamburg', [9.993, 53.5507]],
  ['Munich', [11.5755, 48.1374]],
  ['Cologne', [6.95, 50.9333]],
  ['Frankfurt', [8.6842, 50.1155]],
  ['Stuttgart', [9.177, 48.7823]],
  ['Dresden', [13.7383, 51.0509]],
  ['Bremen', [8.8072, 53.0758]],
  ['Hanover', [9.7332, 52.3705]],
  ['Nuremberg', [11.0775, 49.4542]],
  ['Leipzig', [12.3713, 51.3396]],
];
const dateFormat = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'medium', timeZone: 'UTC',
});
const formatPrice = new Intl.NumberFormat('en-GB', {
  minimumFractionDigits: 1, maximumFractionDigits: 1, signDisplay: 'exceptZero',
});

const container = document.getElementById('map');
container.innerHTML = `
  <style>
    .fuel-note { position: absolute; z-index: 3; top: 10px; left: 10px; pointer-events: none;
      padding: 4px 6px; background: white; font: 12px system-ui; max-width: calc(100% - 20px); }
  </style>
  <div class="fuel-note"><time></time> &middot; Simulated data<br>From the daily national average · euro cents / litre</div>`;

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
    readout.textContent = `Postal area ${selectedArea} · ${formatPrice.format(prices[date][selectedArea])} euro cents / litre`;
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
    features: cities.map(([name, coordinates]) => ({
      type: 'Feature', properties: { name }, geometry: { type: 'Point', coordinates },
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
```
