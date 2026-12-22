# Major rivers of Europe

Follow the Danube, Rhine and other rivers along mapped waterways. Select a line for its name.

Category: Map scenes
Run online: https://l7.antv.vision/examples/line-rivers/

```js
import { Map } from '@antv/l7';

// Natural Earth river and lake centerlines with names and scale ranks.
const rivers = await fetch('https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@v5.1.2/geojson/ne_10m_rivers_lake_centerlines.geojson').then((response) => response.json());
const names = ['Danube', 'Rhine', 'Rhône', 'Seine', 'Loire', 'Elbe', 'Vistula', 'Po', 'Ebro', 'Tajo'];
const features = rivers.features.filter(({ properties }) => names.includes(properties.name));
const data = { type: 'FeatureCollection', features };

const container = document.getElementById('map');
const map = new Map({
  container,
  map: (container) =>
    new window.AMap.Map(container, {
      center: [10, 46],
      viewMode: '2D',
      zooms: [3, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});
await map.ready;
map.fitBounds([[-11, 37], [31, 55]], { padding: 24 });

await map.addComponent({
  id: 'river-details', type: 'popup', coordinates: [0, 0], content: '', visible: false, offsetY: -10,
});
await map.addLayer({
  id: 'rivers',
  type: 'line',
  data,
  stroke: ({ properties }) => properties.name === 'Danube' ? '#f4c77b' : '#80dcd3',
  strokeWidth: ({ properties }) => properties.name === 'Danube' ? 3.5 : 2.6,
  onClick: ({ x, y, properties }) => {
    const coordinates = map.unproject([x / devicePixelRatio, y / devicePixelRatio]);
    if (coordinates) void map.updateComponent('river-details', {
      coordinates, content: properties.name, visible: true,
    });
  },
});

const labels = [
  ['Danube', [19.1, 45.1]],
  ['Rhine', [6.1, 51.6]],
  ['Loire', [0.4, 46.7]],
  ['Vistula', [20.0, 52.7]],
];
await map.addLayer({
  id: 'river-labels',
  type: 'text',
  data: {
    type: 'FeatureCollection',
    features: labels.map(([name, coordinates]) => ({
      type: 'Feature', properties: { name }, geometry: { type: 'Point', coordinates },
    })),
  },
  text: { field: 'name' },
  fill: '#effaf6',
  fontSize: 12,
  haloColor: '#172f38',
});
```
