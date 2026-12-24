# Toggle Great Lakes overlays

Toggle lakes and rivers independently to compare the Great Lakes with the surrounding river network.

Category: Layers
Run online: https://l7.antv.vision/examples/layer-visibility/

```js
import { Map } from '@antv/l7';

// Adapted from Leaflet Layer groups: https://leafletjs.com/examples/layers-control/
const container = document.getElementById('map');
const bounds = [[-96, 40], [-74, 51]];

// Regional subset of Natural Earth river centerlines and Great Lakes shorelines.
const { features } = await fetch('/example-data/great-lakes-hydrography.geojson')
  .then((response) => response.json());
const rivers = features.filter(({ properties }) => properties.kind === 'river');
const lakes = features.filter(({ properties }) => properties.kind === 'lake');

const map = new Map({
  container,
  map: { type: 'none', backgroundColor: '#e0edf2' },
});
await map.ready;
map.fitBounds(bounds, { padding: 22 });

await map.addLayer({
  id: 'land', type: 'polygon', data: '/world-land.geojson', fill: '#f5f5e9',
});
await map.addLayer({
  id: 'rivers',
  type: 'line',
  data: { type: 'FeatureCollection', features: rivers },
  stroke: '#458caa',
  strokeWidth: 1.4,
});
await map.addLayer({
  id: 'lakes',
  type: 'polygon',
  data: { type: 'FeatureCollection', features: lakes },
  fill: '#3c829e',
  stroke: '#2e6b86',
  strokeWidth: 0.8,
});

const names = { rivers: 'Rivers', lakes: 'Lakes' };
const buttons = Object.entries(names).map(([id, name]) => {
  let visible = true;
  return {
    id,
    label: `Toggle ${name.toLowerCase()}`,
    icon: name,
    async onClick({ map }) {
      visible = !visible;
      await map.updateLayer(id, { visible });
    },
  };
});
await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons,
});
```
