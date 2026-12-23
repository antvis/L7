# Global river networks

Explore global river networks drawn from Natural Earth centerlines. Zoom in to follow individual rivers.

Category: Layers
Run online: https://l7.antv.vision/examples/scene-world-river-glow/

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', wrapLongitude: false, backgroundColor: '#071520' },
});
await map.ready;
map.fitBounds([[-179.9, -59], [179.9, 84]], { padding: 24 });

await map.addLayer({
  id: 'world-land', type: 'polygon', data: '/world-land.geojson',
  fill: '#112634', stroke: '#325165', strokeWidth: 0.7,
});

await map.addLayer({
  id: 'river-network', type: 'line',
  // Natural Earth includes both LineString and MultiLineString river centerlines.
  data: 'https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@v5.1.2/geojson/ne_10m_rivers_lake_centerlines.geojson',
  stroke: '#82f3e6', opacity: 0.74,
  strokeWidth: ({ properties }) => properties.scalerank <= 3 ? 1.15 : 0.65,
  glow: { color: '#159dbb', radius: 1.5, opacity: 0.45 },
  strokeLinecap: 'round', strokeLinejoin: 'round',
});
```
