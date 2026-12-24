# Clickable earthquake clusters

Click a cluster to read the number of earthquake events it contains.

Category: Layers
Run online: https://l7.antv.vision/examples/cluster-quake-count/

```js
import { Map } from '@antv/l7';

// Adapted from MapLibre GL JS Clusters: https://maplibre.org/maplibre-gl-js/docs/examples/create-and-style-clusters/

function describeQuake({ isCluster, pointCount, place, magnitude }) {
  return isCluster ? `${pointCount} earthquakes` : `${place} · M${magnitude}`;
}

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-151, 62],
      zoom: 4.75,
      viewMode: '2D',
      zooms: [4, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
  tooltip: ({ properties }) => properties ? describeQuake(properties) : null,
});

const cluster = await map.addLayer({
  id: 'cluster',
  type: 'cluster',
  // USGS snapshot of M2.5+ earthquakes with location, depth, and magnitude.
  data: 'https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr',
  clusterRadius: 34,
  radius: ({ properties }) => (properties.isCluster ? Math.min(30, 10 + Math.sqrt(properties.pointCount)) : 3.4),
  fill: ({ properties }) => (properties.isCluster ? '#85e6bd' : '#ffcf7d'),
  stroke: ({ properties }) => (properties.isCluster ? '#e4fff2' : '#32291d'),
  strokeWidth: ({ properties }) => (properties.isCluster ? 1.5 : 1),

  onClick: ({ coordinate, properties }) => {
    if (!coordinate || !properties) return;
    void map.updateComponent('count', {
      coordinates: coordinate,
      content: describeQuake(properties),
      visible: true,
    });
  },
});

await map.addComponent({
  id: 'count',
  type: 'popup',
  coordinates: [-152, 62],
  content: '',
  visible: false,
  offsetY: -48,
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
