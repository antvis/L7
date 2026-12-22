# 可点击的地震聚合

点击聚合点查看该簇的地震数量。

分类: 图层
在线运行: https://l7.antv.vision/zh/examples/cluster-quake-count/

```js
import { Map } from '@antv/l7';

// Adapted from MapLibre GL JS Clusters: https://maplibre.org/maplibre-gl-js/docs/examples/create-and-style-clusters/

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
});

await map.addLayer({
  id: 'cluster',
  type: 'cluster',
  // USGS snapshot of M2.5+ earthquakes with location, depth, and magnitude.
  data: 'https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr',
  clusterRadius: 34,
  radius: ({ properties }) => (properties.isCluster ? 6 + Math.sqrt(properties.pointCount) : 3),
  fill: ({ properties }) => (properties.isCluster ? '#85e6bd' : '#ffcf7d'),

  onClick: ({ x, y, properties }) => {
    const coordinates = map.unproject([x / devicePixelRatio, y / devicePixelRatio]);
    if (!coordinates) return;
    const content = properties.isCluster
      ? `${properties.pointCount} earthquakes`
      : `Magnitude ${properties.magnitude}`;
    void map.updateComponent('count', { coordinates, content, visible: true });
  },
});

await map.addComponent({
  id: 'count',
  type: 'popup',
  coordinates: [-152, 62],
  content: '',
  visible: false,
});
```
