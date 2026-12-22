# US population density

Use custom breaks to map US state population-density classes.

Category: Layers
Run online: https://l7.antv.vision/examples/polygon-us-density/

```js
import { Map } from '@antv/l7';

// Adapted from Leaflet Choropleth tutorial: https://leafletjs.com/examples/choropleth/

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-98, 39],
      zoom: 3.85,
      viewMode: '2D',
      zooms: [2.8, 20],
      showOversea: true,
      mapStyle: 'amap://styles/whitesmoke',
    }),
});

await map.addLayer({
  id: 'polygon',
  type: 'polygon',
  opacity: 0.76,
  // U.S. state boundaries and population density from the Leaflet choropleth sample.
  data: 'https://mdn.alipayobjects.com/afts/file/8R98T7u2TpoAAAAARXAAAAgAetugAQFr',
  fill: {
    field: 'density',
    scale: {
      type: 'threshold',
      domain: [10, 30, 60, 100, 250],
      range: ['#ffe6aa', '#ffc875', '#ffab59', '#f38151', '#d6564c', '#a23551'],
    },
  },
});
```
