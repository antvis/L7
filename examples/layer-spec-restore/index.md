# Load a layer specification from JSON

Load a JSON layer specification containing a data source and a scale, then pass it to addLayer.

Category: Data
Run online: https://l7.antv.vision/examples/layer-spec-restore/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-151, 62],
      zoom: 4.75,
      viewMode: '2D',
      zooms: [4, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

// Saved L7 layer specification with earthquake color and size mappings.
const spec = await fetch('https://mdn.alipayobjects.com/afts/file/aqYRRq3veGUAAAAAECAAAAgAetugAQFr').then((response) => response.json());
// USGS snapshot of M2.5+ earthquakes with location, depth, and magnitude.
const earthquakes = 'https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr';

await map.addLayer({ ...spec, data: earthquakes });
```
