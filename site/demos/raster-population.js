import { Map } from '@antv/l7';
import '@antv/l7/loaders/cog';
import { Map as MapLibreMap } from 'maplibre-gl';

// WorldPop China 2020 population (CC BY 4.0), 1 km grid downsampled to 2 km.
// The COG layer's band analysis maps cell values through a domain; the
// grayscale result is tinted by the dark basemap underneath. Click to read
// the population value of the nearest cell.

const map = new Map({
  container: 'map',
  onClick: (event) => {
    if (event.coordinate) showPixel(event.coordinate);
  },
  map: (container) =>
    new MapLibreMap({
      container,
      center: [105, 33],
      zoom: 3.6,
      renderWorldCopies: false,
      maxBounds: [[70, 12], [140, 56]],
      minZoom: 2,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

const layer = await map.addLayer({
  id: 'population',
  type: 'cog',
  data: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/china-pop-2020-2km.tif',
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
    : `约 ${Math.round(value).toLocaleString()} 人 / km²`;
  popup.update({ coordinates: position, visible: true });
}
