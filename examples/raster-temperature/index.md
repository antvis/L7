# GFS 0.25° temperature grid

Global 2 m temperature from the GFS 2026-12-16 12Z cycle (0.25° grid, °C). Click the map to read the nearest cell.

Category: Data
Run online: https://l7.antv.vision/examples/raster-temperature/

```js
import { Map } from '@antv/l7';
import '@antv/l7/loaders/cog';

// GFS 0.25° global 2 m temperature, analysis cycle 2026-12-16 12Z
// (NOAA/NCEP, public domain). The GRIB2 message was converted into a
// tiled COG in °C. Click the map to read the cell temperature.

const map = new Map({
  container: 'map',
  onClick: (event) => {
    if (event.coordinate) showPixel(event.coordinate);
  },
  map: (container) =>
    new window.AMap.Map(container, {
      center: [105, 33],
      zoom: 4,
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

const layer = await map.addLayer({
  id: 'temperature',
  type: 'cog',
  // NOAA GFS global 2 m temperature (0.25°, °C), 2026-12-16 12:00 UTC analysis.
  data: 'https://mdn.alipayobjects.com/afts/file/WRSuTI-00I4AAAAAgCAAAAgAetugAQFr/original',
  analysis: {
    operation: 'band',
    bands: [0],
    domain: [-30, 40],
    colorRamp: ['#172554', '#1d4ed8', '#22d3ee', '#a3e635', '#facc15', '#f97316', '#ef4444', '#fef3c7'],
  },
  opacity: 0.8,
});

const readout = document.createElement('div');
readout.style.whiteSpace = 'pre-line';
const popup = await map.addComponent({
  id: 'pixel', type: 'popup', coordinates: [105, 33], content: readout, offsetY: -12, visible: false,
});

function showPixel(position) {
  const cell = layer.queryPixel(position);
  if (!cell) {
    popup.update({ visible: false });
    return;
  }
  const value = cell.value === null || cell.value === undefined ? null : cell.value;
  readout.textContent = value === null ? '无数据' : `${value.toFixed(1)} °C`;
  popup.update({ coordinates: position, visible: true });
}
```
