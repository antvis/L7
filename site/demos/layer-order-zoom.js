import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// OpenLayers Layer Z-Index: https://openlayers.org/en/latest/examples/layer-z-index.html
// U.S. state boundaries and population density from the Leaflet choropleth sample.
const states = 'https://mdn.alipayobjects.com/afts/file/8R98T7u2TpoAAAAARXAAAAgAetugAQFr';
const map = new Map({
  container: 'map',
  map: (container) => new MapLibreMap({
    container, center: [-84.2, 45.3], zoom: 5, renderWorldCopies: false,
    maxBounds: [[-114, 27], [-54, 65]],
    minZoom: 2.5,
    maxPitch: 0,
    style: {
      version: 8,
      sources: {
        // Natural Earth generalized land polygons for the global basemap.
        land: { type: 'geojson', data: '/world-land.geojson' },
        states: { type: 'geojson', data: states },
      },
      layers: [
        { id: 'water', type: 'background', paint: { 'background-color': '#e7f1f5' } },
        { id: 'land', type: 'fill', source: 'land', paint: { 'fill-color': '#f7f4eb' } },
        { id: 'state-borders', type: 'line', source: 'states', paint: { 'line-color': '#947456' } },
      ],
    },
  }),
});

await map.addLayer({
  id: 'states', type: 'polygon', data: states, fill: '#e8b66d', opacity: 0.72, zIndex: 1,
});
await map.addLayer({
  // Natural Earth shoreline polygons for the five North American Great Lakes.
  id: 'lakes', type: 'polygon', data: 'https://mdn.alipayobjects.com/afts/file/TdqSTKNXaZgAAAAARnAAAAgAetugAQFr', fill: '#368ca6',
  zIndex: 2, minVisibleZoom: 5,
});

let lakesOnTop = true;
await map.addComponent({
  id: 'tools', type: 'control', position: 'top-right', offsetX: -14, offsetY: 14,
  buttons: [[
    { id: 'zoom-4', label: 'Zoom to level 4', icon: 'Zoom 4', onClick: () => map.setZoom(4) },
    { id: 'zoom-5', label: 'Zoom to level 5', icon: 'Zoom 5', onClick: () => map.setZoom(5) },
  ], [{
    id: 'swap', label: 'Swap lake and state layer order', icon: 'Swap',
    async onClick() {
      lakesOnTop = !lakesOnTop;
      await map.updateLayer('lakes', { zIndex: lakesOnTop ? 2 : 0 });
    },
  }]],
});
