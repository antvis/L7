# Airport symbols

Place plane silhouettes at major European airports.

Category: Layers
Run online: https://l7.antv.vision/examples/icon-airport-symbols/

```js
import { Map } from '@antv/l7';

// Adapted from deck.gl IconLayer: https://deck.gl/docs/api-reference/layers/icon-layer

// OurAirports point data with airport names, codes, and categories.
const data = await fetch('https://mdn.alipayobjects.com/afts/file/Bf0PTbEDb7EAAAAAgBAAAAgAetugAQFr').then((response) => response.json());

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

await map.addLayer({
  id: 'icon',
  type: 'icon',
  data: {
    ...data,
    features: data.features.filter(({ properties }) => properties.kind === 'Major airport'),
  },
  // PNG icon used to mark airport locations.
  iconUrl: 'https://mdn.alipayobjects.com/afts/file/851KRKe-GSkAAAAAGWAAAAgAetugAQFr',
  height: 19,
  tint: '#a8f6e7',
});
```
