# Add and remove an airport layer

Query a layer by ID and use one button to add or remove it.

Category: Layers
Run online: https://l7.antv.vision/examples/layer-lifecycle/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [1, 46],
      zoom: 4.9,
      viewMode: '2D',
      zooms: [3, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

const airports = {
  id: 'airports',
  type: 'point',
  stroke: '#172842',
  strokeWidth: 1,
  // OurAirports point data with airport names, codes, and categories.
  data: 'https://mdn.alipayobjects.com/afts/file/Bf0PTbEDb7EAAAAAgBAAAAgAetugAQFr',
  radius: 5,
  fill: '#faca8f',
};
await map.addLayer(airports);

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'toggle-airports',
      label: 'Add or remove airports',
      icon: 'Airports',
      async onClick({ map }) {
        if (map.getLayer('airports')) map.removeLayer('airports');
        else await map.addLayer(airports);
      },
    },
  ],
});
```
