import { Map } from '@antv/l7';

// Adapted from deck.gl Trips data: https://github.com/visgl/deck.gl-data/tree/master/examples/trips

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [-74.006, 40.711],
      zoom: 14,
      viewMode: '3D',
      pitch: 50,
      rotation: -30,
      maxPitch: 50,
      zooms: [7, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    });
    map.setLimitBounds(new window.AMap.Bounds([-82, 32], [-65, 49]));
    return map;
  },
});

const rows = await fetch('https://mdn.alipayobjects.com/afts/file/EzVlSqBT30sAAAAAZ6AAAAgAetugAQFr').then((response) =>
  response.json(),
);
const data = {
  type: 'FeatureCollection',
  features: rows.map(({ longitude, latitude, height }) => ({
    type: 'Feature',
    geometry: { type: 'Point', coordinates: [longitude, latitude] },
    properties: { height },
  })),
};

await map.addLayer({
  id: 'column',
  type: 'column',
  data,
  elevation: { field: 'height' },
  radius: 16,
  fill: '#71c9ed',
});
