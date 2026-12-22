# Popup information card

Use an HTMLElement to compose a card with a heading and location details.

Category: Components
Run online: https://l7.antv.vision/examples/popup-dom-content/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-99, 42],
      zoom: 4.6,
      viewMode: '2D',
      zooms: [2.8, 20],
      showOversea: true,
      mapStyle: 'amap://styles/whitesmoke',
    }),
});

await map.addLayer({
  id: 'lakes',
  type: 'polygon',
  // HydroLAKES polygons for the 3,000 largest lakes, with area in km².
  data: 'https://mdn.alipayobjects.com/afts/file/xIEoQJfoxOsAAAAAgNAAAAgAetugAQFr',
  fill: '#5199b8',
});

const card = document.createElement('div');
const heading = document.createElement('strong');
heading.textContent = 'Lake Superior';
const details = document.createElement('div');
details.textContent = '82,100 km² · Laurentian Great Lakes';
details.style.cssText = 'margin-top:4px;color:#586774;font-size:12px';
card.append(heading, details);

await map.addComponent({
  id: 'note',
  type: 'popup',
  coordinates: [-87.5, 47.5],
  content: card,
  closeButton: false,
  offsetY: -14,
});
```
