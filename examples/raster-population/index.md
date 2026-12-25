# China population raster

WorldPop 2020 China 1 km population grid (resampled to 2 km), shaded by density. Click to read the cell value.

Category: Data
Run online: https://l7.antv.vision/examples/raster-population/

```js
import { Map } from '@antv/l7';
import '@antv/l7/loaders/cog';

// WorldPop China 2020 population (CC BY 4.0), 0.033° grid resampled to GCJ-02.
// The COG layer's band analysis maps cell values through a glow colorRamp
// over the dark AMap basemap. Click to read the population value of the
// nearest cell.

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
  id: 'population',
  type: 'cog',
  // WorldPop 2020 China population density in GCJ-02 (people/km²).
  data: 'https://mdn.alipayobjects.com/afts/file/faXgRZRvB94AAAAAgDAAAAgAetugAQFr/original',
  analysis: {
    operation: 'band',
    bands: [0],
    domain: [0, 5000],
    colorRamp: ['#0b1026', '#3b1d6e', '#c026d3', '#fbbf24', '#fff7d6'],
  },
  opacity: 0.85,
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
  readout.textContent = value === null
    ? '无人居住格点'
    : `约 ${Math.round(value).toLocaleString('zh-CN')} 人 / km²`;
  popup.update({ coordinates: position, visible: true });
}
```
