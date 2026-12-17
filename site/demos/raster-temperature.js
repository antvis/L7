import { Map } from '@antv/l7';
import '@antv/l7/loaders/cog';
import { Map as MapLibreMap } from 'maplibre-gl';

// GFS 0.25° global 2 m temperature, analysis cycle 2026-12-16 12Z
// (NOAA/NCEP, public domain). The GRIB2 message was converted into a
// georeferenced GeoTIFF in °C. Click the map to read the cell temperature.

const map = new Map({
  container: 'map',
  onClick: (event) => {
    if (event.coordinate) showPixel(event.coordinate);
  },
  map: (container) =>
    new MapLibreMap({
      container,
      center: [105, 33],
      zoom: 3.2,
      renderWorldCopies: false,
      maxBounds: [[60, -5], [150, 65]],
      minZoom: 2,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

const layer = await map.addLayer({
  id: 'temperature',
  type: 'cog',
  data: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/gfs-t2m-20261216-12z.tif',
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
