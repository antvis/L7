# City population by grid cell

Sum city populations within each grid cell. Click a cell to see its total.

Category: Layers
Run online: https://l7.antv.vision/examples/grid-city-population/

```js
import { Map } from '@antv/l7';

const format = new Intl.NumberFormat('en');
let popup;
const map = new Map({
  container: 'map',
  onClick: ({ coordinate, pickInfo }) => {
    if (!popup) return;
    if (!coordinate || !pickInfo) {
      popup.update({ visible: false });
      return;
    }
    const population = format.format(pickInfo.properties.weightSum);
    popup.update({ coordinates: coordinate, content: `Total city population: ${population}`, visible: true });
  },
  map: (container) =>
    new window.AMap.Map(container, {
      center: [112, 31],
      zoom: 3.7,
      viewMode: '2D',
      mapStyle: 'amap://styles/whitesmoke',
    }),
});

popup = await map.addComponent({
  id: 'cell-details', type: 'popup', coordinates: [0, 0], content: '', visible: false,
});

await map.addLayer({
  id: 'grid',
  type: 'grid',
  // GeoNames city locations with names, population counts, and capital flags.
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  cellSizeMeters: 220_000,
  weight: { field: 'population' },
  fill: {
    field: 'weightSum',
    scale: {
      type: 'threshold',
      domain: [2e6, 6e6, 15e6],
      range: ['#426b8c', '#62a3b3', '#f0a67a', '#ffe496'],
    },
  },
  stroke: '#324d62',
  strokeWidth: 1,
  pickable: true,
});
```
