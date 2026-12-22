# Categorical continents

Color countries by continent using an explicit categorical palette.

Category: Layers
Run online: https://l7.antv.vision/examples/style-ordinal-continent/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-39, 17],
      zoom: 2,
      viewMode: '2D',
      zooms: [2.2, 20],
      showOversea: true,
      mapStyle: 'amap://styles/normal',
    }),
});

await map.addLayer({
  id: 'polygon',
  type: 'polygon',
  opacity: 0.76,
  // Natural Earth country boundaries and selected attributes.
  data: 'https://mdn.alipayobjects.com/afts/file/y0GdSrsXC9sAAAAAUAAAAAgAetugAQFr',
  fill: {
    field: 'continent',
    scale: {
      type: 'ordinal',
      domain: ['Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania'],
      range: ['#daa16a', '#cf8098', '#a590d5', '#72a8cd', '#67b4a1', '#c3ca88'],
      unknown: '#566478',
    },
  },
});
```
