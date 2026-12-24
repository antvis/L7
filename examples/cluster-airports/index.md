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
  tooltip: ({ properties }) => {
    if (!properties) return null;
    return properties.isCluster
      ? `${properties.pointCount} airports`
      : `${properties.name} · ${properties.code}`;
  },
});

const cluster = await map.addLayer({
  id: 'cluster',
  type: 'cluster',
  // OurAirports point data with airport names, codes, and categories.
  data: 'https://mdn.alipayobjects.com/afts/file/Bf0PTbEDb7EAAAAAgBAAAAgAetugAQFr',
  clusterRadius: 34,
  pickable: true,
  radius: ({ properties }) => (properties.isCluster ? Math.min(30, 10 + Math.sqrt(properties.pointCount)) : 3.4),
  fill: ({ properties }) => (properties.isCluster ? '#85e6bd' : '#ffcf7d'),
  stroke: ({ properties }) => (properties.isCluster ? '#e4fff2' : '#32291d'),
  strokeWidth: ({ properties }) => (properties.isCluster ? 1.5 : 1),
});

let labelZoom = Math.floor(map.getZoom());
await map.addLayer({
  id: 'cluster-counts',
  type: 'text',
  data: cluster.getClusters(labelZoom),
  text: ({ properties }) => String(properties.pointCount),
  fontSize: 11,
  fontWeight: 'bold',
  fill: '#14342d',
  collision: true,
  collisionPriority: { field: 'pointCount' },
  pickable: false,
});

map.subscribeView(({ camera }) => {
  const zoom = Math.floor(camera.zoom);
  if (zoom === labelZoom) return;
  labelZoom = zoom;
  void map.setData('cluster-counts', cluster.getClusters(zoom));
});
```
