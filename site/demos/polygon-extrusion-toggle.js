import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-74.005, 40.714],
      zoom: 13.15,
      pitch: 54,
      bearing: -22,
      renderWorldCopies: false,
      maxBounds: [[-82, 32], [-65, 49]],
      minZoom: 6,
      maxPitch: 54,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

await map.addLayer({
  id: 'polygon',
  type: 'polygon',
  // Overture Maps building footprints and heights for Manhattan.
  data: 'https://mdn.alipayobjects.com/afts/file/1cEsQbgo4WIAAAAAgDAAAAgAetugAQFr',
  elevation: { field: 'height' },
  fill: '#d29884',
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'flat',
      label: 'Flat footprints',
      icon: 'Flat',
      onClick: ({ map }) => map.updateLayer('polygon', { extruded: false }),
    },
    {
      id: 'towers',
      label: 'Extrude footprints',
      icon: 'Extrude',
      onClick: ({ map }) => map.updateLayer('polygon', { extruded: true }),
    },
  ],
});
