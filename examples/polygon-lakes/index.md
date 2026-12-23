# North American Great Lakes

Compare the five lakes by their mapped shorelines. Select a lake for its name.

Category: Layers
Run online: https://l7.antv.vision/examples/polygon-lakes/

```js
import { Map } from '@antv/l7';

// Natural Earth shoreline polygons for the five North American Great Lakes.
const lakes = await fetch('https://mdn.alipayobjects.com/afts/file/TdqSTKNXaZgAAAAARnAAAAgAetugAQFr').then((response) => response.json());
const labels = {
  Superior: [-87.5, 47.7],
  Michigan: [-87, 44],
  Huron: [-82.6, 44.7],
  Erie: [-81.4, 42.2],
  Ontario: [-77.9, 43.67],
};

const container = document.getElementById('map');
const map = new Map({
  container,
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-84.1, 45.15],
      viewMode: '2D',
      zooms: [3.5, 20],
      showOversea: true,
      mapStyle: 'amap://styles/whitesmoke',
    }),
});
await map.ready;
map.fitBounds([[-92.2, 41.2], [-76, 49.1]], { padding: 30 });

await map.addComponent({
  id: 'lake-details', type: 'popup', coordinates: [0, 0], content: '', visible: false, offsetY: -10,
});
await map.addLayer({
  id: 'lakes',
  type: 'polygon',
  data: lakes,
  fill: '#287b9e',
  opacity: 0.76,
  stroke: '#175678',
  strokeWidth: 1,
  onClick: ({ properties }) => {
    void map.updateComponent('lake-details', {
      coordinates: labels[properties.name], content: `Lake ${properties.name}`, visible: true,
    });
  },
});

await map.addLayer({
  id: 'lake-labels',
  type: 'text',
  data: {
    type: 'FeatureCollection',
    features: Object.entries(labels).map(([name, coordinates]) => ({
      type: 'Feature', properties: { name }, geometry: { type: 'Point', coordinates },
    })),
  },
  text: { field: 'name' },
  fill: '#ffffff',
  fontSize: 12,
  fontWeight: '600',
  haloColor: '#175678',
});
```
