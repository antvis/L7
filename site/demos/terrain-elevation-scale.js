import { Map } from '@antv/l7';

const terrain = await fetch('https://mdn.alipayobjects.com/afts/file/UxveT5vUDxwAAAAAQbAAAAgAetugAQFr').then((response) => response.json());

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [6.85, 45.83],
      zoom: 9.7,
      viewMode: '3D',
      pitch: 52,
      rotation: -22,
      maxPitch: 52,
      zooms: [7, 20],
      showOversea: true,
      mapStyle: 'amap://styles/normal',
    });
    map.setLimitBounds(new window.AMap.Bounds([-5, 36], [23, 54]));
    return map;
  },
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
