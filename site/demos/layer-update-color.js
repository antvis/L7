import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Adapted from MapLibre GL JS Change layer color with buttons: https://maplibre.org/maplibre-gl-js/docs/examples/change-a-layers-color-with-buttons/

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [14, 48],
      zoom: 3.05,
      renderWorldCopies: false,
      maxBounds: [[-28, 27], [42, 72]],
      minZoom: 2,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/fiord',
    }),
});

// NGA World Port Index points with port names, ranks, and types.
const data = await fetch('https://mdn.alipayobjects.com/afts/file/5HHhSb9glyoAAAAAZ0AAAAgAetugAQFr').then((response) => response.json());

const nearby = {
  ...data,
  features: data.features.filter(
    ({
      geometry: {
        coordinates: [x, y],
      },
    }) => x > -7 && x < 31 && y > 36 && y < 64,
  ),
};

await map.addLayer({
  id: 'ports',
  type: 'point',
  data: nearby,
  radius: 4,
  fill: '#8ee8e3',
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'warm',
      label: 'Warm palette',
      icon: 'Amber',
      onClick: ({ map }) => map.updateLayer('ports', { fill: '#ffd185', radius: 6 }),
    },
    {
      id: 'cool',
      label: 'Cool palette',
      icon: 'Aqua',
      onClick: ({ map }) => map.updateLayer('ports', { fill: '#8ee8e3', radius: 4 }),
    },
  ],
});
