# Airport clusters

Zoom to see nearby airports merge into and split out of clusters.

Category: Layers
Run online: https://l7.antv.vision/examples/cluster-airports/

```js
import { Map } from '@antv/l7';

// Adapted from MapLibre GL JS Clusters: https://maplibre.org/maplibre-gl-js/docs/examples/create-and-style-clusters/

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

await map.addLayer({
  id: 'cluster',
  type: 'cluster',
  // OurAirports point data with airport names, codes, and categories.
  data: 'https://mdn.alipayobjects.com/afts/file/Bf0PTbEDb7EAAAAAgBAAAAgAetugAQFr',
  clusterRadius: 34,
  radius: ({ properties }) => (properties.isCluster ? 6 + Math.sqrt(properties.pointCount) : 3),
  fill: ({ properties }) => (properties.isCluster ? '#85e6bd' : '#ffcf7d'),
});
```
