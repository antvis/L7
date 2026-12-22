# Landsat vegetation index and pixel query

Switch between NDVI, NDWI, and a band difference over AMap satellite imagery. Click the image to inspect the cell, source bands, and result.

Category: Data
Run online: https://l7.antv.vision/examples/raster-ndvi/

```js
import { Map } from '@antv/l7';
import '@antv/l7/loaders/cog';

// Landsat 8 sample from the L7 2.x NDVI example. Source bands contain digital numbers.
// AMap.convertFrom with 'gps' gives the GCJ-02 center and bounds for this crop.
const center = [130.572515, 47.006097];
const bounds = [130.403627, 46.908116, 130.741466, 47.104484];
const modes = {
  NDVI: { operation: 'normalizedDifference', bands: [2, 1], domain: [0, 0.5] },
  NDWI: { operation: 'normalizedDifference', bands: [0, 2], domain: [-0.5, 0.15] },
  'NIR − Red': { operation: 'subtract', bands: [2, 1], domain: [-1000, 13000] },
};
const bandNames = ['Green', 'Red', 'NIR'];
// Load the AMap JS API before running outside the gallery.
const { AMap } = window;
const basemap = new AMap.Map('map', {
  center, zoom: 11.3, viewMode: '2D',
  layers: [new AMap.TileLayer.Satellite(), new AMap.TileLayer.RoadNet()],
});
const map = new Map({ map: basemap });
let active = 'NDVI';
let position = center;
let layer = await map.addLayer({
  // Landsat 8 raster with green, red, and near-infrared bands for index calculations.
  id: 'landsat', type: 'cog', data: 'https://mdn.alipayobjects.com/afts/file/nxYfSZmAcsEAAAAAVIAAAAgAetugAQFr', analysis: modes[active],
  bounds, opacity: 0.8,
});
const readout = document.createElement('div');
readout.style.whiteSpace = 'pre-line';
const popup = await map.addComponent({
  id: 'pixel', type: 'popup', coordinates: position, content: readout, offsetY: -12, visible: false,
});

function showPixel() {
  const cell = layer.queryPixel(position);
  if (!cell) {
    popup.update({ visible: false });
    return;
  }
  const values = cell.bands.map((value, index) => `${bandNames[modes[active].bands[index]]} ${value}`);
  const result = cell.value === null ? 'No data' : Number(cell.value.toFixed(3));
  readout.textContent = `${active} ${result} · Row ${cell.row}, col ${cell.column}\n${values.join(' / ')}`;
  popup.update({ coordinates: position, visible: true });
}

basemap.on('click', ({ lnglat }) => {
  position = [lnglat.getLng(), lnglat.getLat()];
  showPixel();
});
await map.addComponent({
  id: 'tools', type: 'control', position: 'top-right', offsetX: -14, offsetY: 14,
  buttons: Object.keys(modes).map((mode) => ({
    id: mode, label: `Show ${mode}`, icon: mode,
    async onClick() {
      layer = await map.updateLayer('landsat', { analysis: modes[mode] });
      active = mode;
      showPixel();
    },
  })),
});
await map.addComponent({ id: 'scale', type: 'scale', position: 'bottom-right', offsetX: -14, offsetY: -14 });
showPixel();
```
