import { Map } from '@antv/l7';

// Adapted from OpenLayers Custom control: https://openlayers.org/en/latest/examples/custom-controls.html

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [14, 48],
      zoom: 4.05,
      viewMode: '2D',
      zooms: [3, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    });
    map.setLimitBounds(new window.AMap.Bounds([-28, 27], [42, 72]));
    return map;
  },
});

await map.addLayer({
  id: 'cities',
  type: 'point',
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  radius: 5,
  fill: '#86d3bb',
});

const pin = document.createElement('span');
pin.textContent = '⌖';
pin.style.color = '#006e6c';

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'london',
      label: 'Go to London',
      icon: pin,
      onClick: ({ map }) => map.setCamera({ longitude: -0.1276, latitude: 51.5072, zoom: 6.5 }),
    },
  ],
});
