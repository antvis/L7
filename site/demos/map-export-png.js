import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const basemap = new MapLibreMap({
  container: 'map', center: [5.5, 47.5], zoom: 4, renderWorldCopies: false,
  canvasContextAttributes: { preserveDrawingBuffer: true },
  maxBounds: [[-28, 27], [42, 72]],
  minZoom: 2,
  maxPitch: 0,
  style: {
    version: 8,
    sources: {
      land: { type: 'geojson', data: '/world-land.geojson' },
      rivers: { type: 'geojson', data: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/rivers.geojson' },
    },
    layers: [
      { id: 'water', type: 'background', paint: { 'background-color': '#e6eff6' } },
      { id: 'land', type: 'fill', source: 'land', paint: { 'fill-color': '#f2eee2' } },
      { id: 'coast', type: 'line', source: 'land', paint: { 'line-color': '#c3b9a7' } },
      { id: 'rivers', type: 'line', source: 'rivers', paint: { 'line-color': '#92b7c8' } },
    ],
  },
});
const loaded = basemap.once('idle');
const map = new Map({ map: basemap });
const airports = await fetch('https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/airports.geojson').then((response) => response.json());
const codes = new Set(['LHR', 'CDG', 'AMS', 'FRA', 'MAD', 'FCO', 'VIE', 'CPH', 'LIS', 'BCN']);
const data = { ...airports, features: airports.features.filter(({ properties }) => codes.has(properties.code)) };

await map.addLayer({ id: 'markers', type: 'point', data, radius: 14, fill: '#9cd7d1' });
await map.addLayer({
  id: 'airport-codes', type: 'text', data, text: { field: 'code' },
  fontSize: 11, fontWeight: 'bold', fill: '#1f3b48',
});
await loaded;
await map.addComponent({
  id: 'tools', type: 'control', position: 'top-right', offsetX: -14, offsetY: 14,
  buttons: [['zoom-in', 'zoom-out'], [{
    id: 'save-png', label: 'Download the current map as PNG', icon: 'PNG',
    async onClick() {
      const url = URL.createObjectURL(await map.exportImage());
      const link = document.createElement('a');
      link.href = url;
      link.download = 'european-airports.png';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    },
  }]],
});
