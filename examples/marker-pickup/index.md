# Draggable pickup point

Drag the green pickup pin or select another pin for its coordinates. Five built-in icons mark sample locations; land boundaries are from Natural Earth.

Category: Components
Run online: https://l7.antv.vision/examples/marker-pickup/

```js
import { Map } from '@antv/l7';

const pickup = [4.9, 52.37];
const map = new Map({
  container: 'map',
  map: { type: 'none', center: pickup, zoom: 5, backgroundColor: '#bcdbe8' },
});

await map.addLayer({
  id: 'land', type: 'polygon', data: '/world-land.geojson', fill: '#e1e9d2',
});

const label = (name, [lng, lat]) => `${name} · ${lat.toFixed(4)}, ${lng.toFixed(4)}`;
await map.addComponent({
  id: 'coordinates', type: 'popup', coordinates: pickup, content: label('Pickup', pickup),
  offsetY: -46, closeButton: false, interactive: false,
});

function select(name, coordinates) {
  void map.updateComponent('coordinates', { coordinates, content: label(name, coordinates) });
}

// Sample stops and place categories, not surveyed amenities.
for (const [icon, name, coordinates, color] of [
  ['pin', 'Landmark', [3.57, 51.45], '#1764d5'],
  ['flag', 'Destination', [6.55, 53.68], '#a13542'],
  ['parking', 'Parking', [6.08, 51.37], '#325684'],
  ['restaurant', 'Dining', [4.40, 51.22], '#9b521d'],
]) {
  await map.addComponent({
    id: icon, type: 'marker', coordinates, icon, color, size: 27,
    onClick: ({ coordinates }) => select(name, coordinates),
  });
}

const showPickup = ({ coordinates }) => select('Pickup', coordinates);
await map.addComponent({
  id: 'pickup', type: 'marker', coordinates: pickup,
  icon: 'car', color: '#157a50', size: 32, draggable: true,
  onClick: showPickup, onDrag: showPickup, onDragEnd: showPickup,
});
```
