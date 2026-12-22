# Population-sized labels

Give cities with greater populations larger type.

Category: Layers
Run online: https://l7.antv.vision/examples/text-population-labels/

```js
import { Map, tdtStyle } from '@antv/l7';

// 生产环境请切换为自己的 Key。
const token = 'b72aa81ac2b3cae941d1eb213499e15e';

// Adapted from deck.gl TextLayer: https://deck.gl/docs/api-reference/layers/text-layer

// GeoNames city locations with names, population counts, and capital flags.
const data = await fetch('https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr').then((response) => response.json());

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [113, 30],
      zoom: 3.65,
      viewMode: '2D',
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'text',
  type: 'text',
  data: {
    ...data,
    features: data.features.filter(({ properties }) => properties.population > 3_800_000),
  },
  text: { field: 'name' },
  fontSize: { field: 'population', scale: { type: 'sqrt', range: [12, 22] } },
  fill: '#cceea5',
  haloColor: '#1d322a',
  fontWeight: 'bold',
});
```
