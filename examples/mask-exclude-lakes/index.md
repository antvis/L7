# Exclude points over lakes

Use an inverse lake mask to clip ports that fall over water.

Category: Layers
Run online: https://l7.antv.vision/examples/mask-exclude-lakes/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-87, 46],
      zoom: 5.1,
      viewMode: '2D',
      zooms: [3.5, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  // NGA World Port Index points with port names, ranks, and types.
  data: 'https://mdn.alipayobjects.com/afts/file/5HHhSb9glyoAAAAAZ0AAAAgAetugAQFr',
  radius: 6,
  fill: '#ffc981',
});

await map.addLayer({
  id: 'mask',
  type: 'mask',
  // HydroLAKES polygons for the 3,000 largest lakes, with area in km².
  data: 'https://mdn.alipayobjects.com/afts/file/xIEoQJfoxOsAAAAAgNAAAAgAetugAQFr',
  targetLayerIds: ['point'],
  clipMode: 'outside',
});
```
