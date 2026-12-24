# Click an airport

Click a major airport to see its name and IATA code.

Category: Layers
Run online: https://l7.antv.vision/examples/pick-airport-click/

```js
import { Map } from '@antv/l7';

// Adapted from MapLibre GL JS Popup on click: https://maplibre.org/maplibre-gl-js/docs/examples/display-a-popup-on-click/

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

await map.addComponent({
  id: 'details',
  type: 'popup',
  coordinates: [0, 0],
  content: '',
  visible: false,
  offsetY: -12,
});

// OurAirports point data with airport names, codes, and categories.
const data = await fetch('https://mdn.alipayobjects.com/afts/file/Bf0PTbEDb7EAAAAAgBAAAAgAetugAQFr').then((response) => response.json());

await map.addLayer({
  id: 'point',
  type: 'point',
  stroke: '#172842',
  strokeWidth: 1,
  data: {
    ...data,
    features: data.features.filter(({ properties }) => properties.kind === 'Major airport'),
  },
  radius: 7,
  fill: '#ffd08b',
  onClick: ({ x, y, properties }) => {
    const coordinates = map.unproject([x / devicePixelRatio, y / devicePixelRatio]);
    if (!coordinates) return;
    const content = properties.code ? `${properties.name} · ${properties.code}` : properties.name;
    void map.updateComponent('details', { coordinates, content, visible: true });
  },
});
```
