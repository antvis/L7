# City markers on the globe

Drag custom city labels or rotate the globe to see them disappear behind it. Land boundaries are from Natural Earth.

Category: Components
Run online: https://l7.antv.vision/examples/marker-globe/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'globe', center: [146, 30], zoom: -0.12 },
});

await map.addLayer({
  id: 'land', type: 'polygon', data: '/world-land.geojson', fill: '#47766f',
});

for (const [id, name, coordinates] of [
  ['tokyo', 'Tokyo', [139.69, 35.69]],
  ['sydney', 'Sydney', [151.21, -33.87]],
  ['san-francisco', 'San Francisco', [-122.42, 37.77]],
]) {
  const element = document.createElement('button');
  element.type = 'button';
  element.textContent = name;
  element.style.cssText = 'padding:4px 8px;border:1px solid #9cc3b5;border-radius:4px;background:#f4fbf7;color:#173e39;font:600 12px system-ui;cursor:inherit';
  await map.addComponent({
    id, type: 'marker', coordinates, element, anchor: 'center', draggable: true,
    onClick: ({ coordinates }) => map.setCenter(coordinates),
  });
}
```
