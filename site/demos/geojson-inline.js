import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [3, 53.4],
      zoom: 5.5,
      viewMode: '2D',
      zooms: [3, 20],
      showOversea: true,
      mapStyle: 'amap://styles/normal',
    });
    map.setLimitBounds(new window.AMap.Bounds([-28, 27], [42, 72]));
    return map;
  },
});

const data = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [4.48, 51.91] },
      properties: { name: 'Rotterdam' },
    },
    {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [9.97, 53.54] },
      properties: { name: 'Hamburg' },
    },
    {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [-0.32, 53.73] },
      properties: { name: 'Hull' },
    },
  ],
};

await map.addLayer({
  id: 'point',
  type: 'point',
  data,
  radius: 10,
  fill: '#f4b970',
});

await map.addComponent({
  id: 'note',
  type: 'popup',
  coordinates: [4.48, 51.91],
  content: 'Rotterdam',
  closeButton: false,
  offsetY: -14,
});
