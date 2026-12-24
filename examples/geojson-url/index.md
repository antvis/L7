# Load GeoJSON from a URL

Pass the Natural Earth port GeoJSON URL directly to a point layer.

Category: Data
Run online: https://l7.antv.vision/examples/geojson-url/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [6, 24],
      zoom: 2,
      viewMode: '2D',
      zooms: [2.5, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  stroke: '#142933',
  strokeWidth: 0.8,
  // NGA World Port Index points with port names, ranks, and types.
  data: 'https://mdn.alipayobjects.com/afts/file/5HHhSb9glyoAAAAAZ0AAAAgAetugAQFr',
  radius: 3,
  fill: '#7fe2c9',
});
```
