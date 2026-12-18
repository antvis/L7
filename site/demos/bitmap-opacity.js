import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [6.85, 45.85],
      zoom: 9.65,
      renderWorldCopies: false,
      maxBounds: [[-5, 36], [23, 54]],
      minZoom: 6,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/liberty',
    }),
});

await map.addLayer({
  id: 'bitmap',
  type: 'bitmap',
  // Alpine hillshade image derived from Mapzen Terrain Tiles.
  image: 'https://mdn.alipayobjects.com/afts/file/LVABTphrpZAAAAAAR5AAAAgAetugAQFr',
  bounds: [6.6796875, 45.583289756, 7.03125, 46.073230625],
  opacity: 0.8,
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'opaque',
      label: 'Full opacity',
      icon: '100%',
      onClick: ({ map }) => map.updateLayer('bitmap', { opacity: 1 }),
    },
    {
      id: 'translucent',
      label: 'Half opacity',
      icon: '50%',
      onClick: ({ map }) => map.updateLayer('bitmap', { opacity: 0.5 }),
    },
  ],
});
