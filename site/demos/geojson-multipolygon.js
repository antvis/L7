import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [168, -41],
      zoom: 5.6,
      viewMode: '2D',
      zooms: [4, 20],
      showOversea: true,
      mapStyle: 'amap://styles/whitesmoke',
    });
    map.setLimitBounds(new window.AMap.Bounds([148, -54], [180, -29]));
    return map;
  },
});

const data = await fetch('https://mdn.alipayobjects.com/afts/file/y0GdSrsXC9sAAAAAUAAAAAgAetugAQFr').then((response) => response.json());

const islands = {
  ...data,
  features: data.features.filter(({ geometry }) => geometry.coordinates.length > 1),
};

await map.addLayer({
  id: 'polygon',
  type: 'polygon',
  opacity: 0.76,
  data: islands,
  fill: '#4bb8a7',
});
