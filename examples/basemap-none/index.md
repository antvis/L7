# No basemap

Plot port locations in a standalone Mercator view with type: none.

Category: Basemaps
Run online: https://l7.antv.vision/examples/basemap-none/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [14, 48], zoom: 3.2, wrapLongitude: false },
});

await map.addLayer({
  id: 'ports',
  type: 'point',
  // NGA World Port Index points with port names, ranks, and types.
  data: 'https://mdn.alipayobjects.com/afts/file/5HHhSb9glyoAAAAAZ0AAAAgAetugAQFr',
  radius: 3.5,
  fill: '#8be1cc',
});
```
