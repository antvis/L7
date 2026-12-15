import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [1, 46],
      zoom: 4.9,
      viewMode: '2D',
      zooms: [3, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    });
    map.setLimitBounds(new window.AMap.Bounds([-28, 27], [42, 72]));
    return map;
  },
});

const airports = {
  id: 'airports',
  type: 'point',
  data: 'https://mdn.alipayobjects.com/afts/file/Bf0PTbEDb7EAAAAAgBAAAAgAetugAQFr',
  radius: 5,
  fill: '#faca8f',
};
await map.addLayer(airports);

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'toggle-airports',
      label: 'Add or remove airports',
      icon: 'Airports',
      async onClick({ map }) {
        if (map.getLayer('airports')) map.removeLayer('airports');
        else await map.addLayer(airports);
      },
    },
  ],
});
