# Round-trip a layer style

Serialize and restore declarative color and size mappings with JSON.

Category: Data
Run online: https://l7.antv.vision/examples/layer-spec-roundtrip/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [14, 48],
      zoom: 4.05,
      viewMode: '2D',
      zooms: [3, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

const config = {
  id: 'airports',
  type: 'point',
  stroke: '#172842',
  strokeWidth: 1,
  fill: {
    field: 'kind',
    scale: {
      type: 'ordinal',
      domain: ['Major airport', 'Regional airport', 'Small airport', 'Seaplane base'],
      range: ['#ffbf69', '#63e7e2', '#b9f18d', '#f4a3ff'],
    },
  },
  radius: {
    field: 'kind',
    scale: {
      type: 'ordinal',
      domain: ['Major airport', 'Regional airport', 'Small airport', 'Seaplane base'],
      range: [7, 4, 2.5, 2],
    },
  },
};
const restored = JSON.parse(JSON.stringify(config));

// OurAirports point data with airport names, codes, and categories.
await map.addLayer({ ...restored, data: 'https://mdn.alipayobjects.com/afts/file/Bf0PTbEDb7EAAAAAgBAAAAgAetugAQFr' });
```
