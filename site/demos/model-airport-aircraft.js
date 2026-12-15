import { Map } from '@antv/l7';
import '@antv/l7/loaders/model';

// Adapted from deck.gl ScenegraphLayer: https://deck.gl/docs/api-reference/mesh-layers/scenegraph-layer. Boeing 747 by manilov.ap, CC BY 4.0.

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [-122.38, 37.615],
      zoom: 14.6,
      viewMode: '3D',
      pitch: 46,
      rotation: 18,
      maxPitch: 46,
      zooms: [7, 20],
      showOversea: true,
      mapStyle: 'amap://styles/normal',
    });
    map.setLimitBounds(new window.AMap.Bounds([-128, 33], [-116, 43]));
    return map;
  },
});

await map.addLayer({
  id: 'model',
  type: 'model',
  data: 'https://mdn.alipayobjects.com/afts/file/_0KlToIkzzIAAAAAgBAAAAgAetugAQFr',
  coordinates: [-122.38, 37.615, 32],
  scale: 32,
  rotation: [0, 0, 30],
});
