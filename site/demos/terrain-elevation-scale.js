import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const terrain = await fetch('https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/alps-dem.json').then((response) => response.json());

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [6.85, 45.83],
      zoom: 8.7,
      pitch: 52,
      bearing: -22,
      renderWorldCopies: false,
      maxBounds: [[-5, 36], [23, 54]],
      minZoom: 6,
      maxPitch: 52,
      style: 'https://tiles.openfreemap.org/styles/liberty',
    }),
});

await map.addLayer({
  id: 'terrain',
  type: 'terrain',
  data: terrain,
  fill: '#8dcacc',
  elevationScale: 1,
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'natural',
      label: 'Natural elevation',
      icon: '1×',
      onClick: ({ map }) => map.updateLayer('terrain', { elevationScale: 1 }),
    },
    {
      id: 'exaggerated',
      label: 'Exaggerated elevation',
      icon: '3×',
      onClick: ({ map }) => map.updateLayer('terrain', { elevationScale: 3 }),
    },
  ],
});
