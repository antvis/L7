# Filter a layer by magnitude

Use setData to switch between all events and earthquakes of magnitude 3 or above.

Category: Layers
Run online: https://l7.antv.vision/examples/layer-data-filter/

```js
import { Map } from '@antv/l7';

// Adapted from deck.gl Data filtering: https://deck.gl/docs/api-reference/extensions/data-filter-extension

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

// USGS snapshot of M2.5+ earthquakes with location, depth, and magnitude.
const data = await fetch('https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr').then((response) => response.json());

await map.addLayer({
  id: 'events',
  type: 'point',
  stroke: '#251b2b',
  strokeWidth: 0.8,
  data,
  radius: {
    field: 'magnitude',
    scale: { type: 'sqrt', domain: [0, 7], range: [1.8, 14], clamp: true },
  },
  fill: '#f7aa70',
  opacity: 0.72,
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'all',
      label: 'All earthquakes',
      icon: 'All',
      onClick: ({ map }) => map.setData('events', data),
    },
    {
      id: 'strong',
      label: 'Magnitude 3+',
      icon: 'M3+',
      onClick: ({ map }) =>
        map.setData('events', {
          ...data,
          features: data.features.filter(({ properties }) => properties.magnitude >= 3),
        }),
    },
  ],
});
```
