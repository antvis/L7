# Earthquakes within California

Clip earthquake markers to the California state polygon.

Category: Layers
Run online: https://l7.antv.vision/examples/mask-california/

```js
import { Map } from '@antv/l7';

// Adapted from deck.gl MaskExtension: https://deck.gl/docs/api-reference/extensions/mask-extension

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-122, 39],
      zoom: 5.1,
      viewMode: '2D',
      zooms: [4, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

await map.addLayer({
  id: 'point',
  type: 'point',
  // USGS snapshot of M2.5+ earthquakes with location, depth, and magnitude.
  data: 'https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr',
  radius: {
    field: 'magnitude',
    scale: { type: 'sqrt', domain: [0, 7], range: [1.8, 14], clamp: true },
  },
  fill: '#f7aa70',
  opacity: 0.72,
});

// U.S. state boundaries and population density from the Leaflet choropleth sample.
const states = await fetch('https://mdn.alipayobjects.com/afts/file/8R98T7u2TpoAAAAARXAAAAgAetugAQFr').then((response) => response.json());

await map.addLayer({
  id: 'mask',
  type: 'mask',
  data: {
    ...states,
    features: states.features.filter(({ properties }) => properties.name === 'California'),
  },
  targetLayerIds: ['point'],
  clipMode: 'inside',
});
```
