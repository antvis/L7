# Airport label fallbacks

Show a placeholder where a major airport has no IATA code.

Category: Layers
Run online: https://l7.antv.vision/examples/style-field-fallback/

```js
import { Map } from '@antv/l7';

// OurAirports point data with airport names, codes, and categories.
const data = await fetch('https://mdn.alipayobjects.com/afts/file/Bf0PTbEDb7EAAAAAgBAAAAgAetugAQFr').then((response) => response.json());
for (const feature of data.features) {
  if (!feature.properties.code) delete feature.properties.code;
}

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [10, 48],
      zoom: 5.5,
      viewMode: '2D',
      zooms: [3, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'text',
  type: 'text',
  data: {
    ...data,
    features: data.features.filter(({ properties }) => properties.kind === 'Major airport'),
  },
  text: { field: 'code', fallback: '—' },
  fontSize: 13,
  fill: '#a5eadb',
  haloColor: '#1a3038',
});
```
