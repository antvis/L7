import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [-151, 62],
      zoom: 4.75,
      viewMode: '2D',
      zooms: [4, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    });
    map.setLimitBounds(new window.AMap.Bounds([-175, 47], [-125, 73]));
    return map;
  },
});

const spec = await fetch('https://mdn.alipayobjects.com/afts/file/aqYRRq3veGUAAAAAECAAAAgAetugAQFr').then((response) => response.json());
const earthquakes = 'https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr';

await map.addLayer({ ...spec, data: earthquakes });
