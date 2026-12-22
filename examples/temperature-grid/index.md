# Global temperature grid

Global 2 m temperature on a globe from the NOAA GFS 2026-12-16 12Z cycle. Click the globe to read the nearest 0.25° cell in °C.

Category: Data
Run online: https://l7.antv.vision/examples/temperature-grid/

```js
import { Map } from '@antv/l7';
import '@antv/l7/loaders/cog';

const locale = document.documentElement.lang || 'en';
const format = new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
let popup;
const map = new Map({
  container: 'map',
  onClick: ({ coordinate }) => {
    if (!popup) return;
    const cell = coordinate && temperature.queryPixel(coordinate);
    if (!cell) {
      popup.update({ visible: false });
      return;
    }
    popup.update({
      coordinates: coordinate,
      content: cell.value == null
        ? (locale.startsWith('zh') ? '无气温数据' : 'No temperature data')
        : `${format.format(cell.value)} °C`,
      visible: true,
    });
  },
  map: {
    type: 'globe', center: [105, 25], zoom: -0.12,
    atmosphere: { color: '#76b8ff', thickness: 0.08, opacity: 0.85 },
  },
});

const temperature = await map.addLayer({
  id: 'temperature-grid',
  type: 'cog',
  // NOAA GFS global 2 m temperature (0.25°, °C), 2026-12-16 12:00 UTC analysis.
  data: 'https://mdn.alipayobjects.com/afts/file/WRSuTI-00I4AAAAAgCAAAAgAetugAQFr/original',
  analysis: {
    operation: 'band',
    bands: [0],
    domain: [-30, 40],
    colorRamp: ['#172554', '#1d4ed8', '#22d3ee', '#a3e635', '#facc15', '#f97316', '#ef4444', '#fef3c7'],
  },
  opacity: 0.85,
});

await map.addLayer({
  id: 'administrative-boundaries',
  type: 'polygon',
  // Reuse the country and region boundaries from the Neon City Globe demo.
  data: 'https://mdn.alipayobjects.com/afts/file/SNcxQr2D4FIAAAAAgDAAAAgAetugAQFr',
  fill: '#00000000',
  stroke: '#15243dcc',
  strokeWidth: 0.8,
});

popup = await map.addComponent({
  id: 'temperature-readout', type: 'popup', coordinates: [105, 25], offsetY: -12, visible: false,
});
```
