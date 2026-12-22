# Zhejiang administrative map

Explore Zhejiang’s prefecture-level city boundaries using Tianditu GeoJSON.

Category: Map scenes
Run online: https://l7.antv.vision/examples/scene-zhejiang-province/

```js
import { Map } from '@antv/l7';

// 天地图行政区域可视化导出的 CGCS2000 经纬度，GeoJSON 通过 TopThink CDN 加载。
// Tianditu prefecture-level city boundaries for Zhejiang.
const response = await fetch('https://jsdelivr.topthink.com/npm/@lzxue/l7-tianditu-data@0.2.0/provinces/330000/cities.json');
if (!response.ok) throw new Error(`加载天地图行政区划失败（HTTP ${response.status}）`);
const { features: districts } = await response.json();
const labelCoordinates = {
  '舟山市': [122.078, 30.081], '衢州市': [118.692, 28.867], '金华市': [119.946, 29.164],
  '绍兴市': [120.654, 29.793], '杭州市': [119.39, 29.88], '丽水市': [119.291, 28.108],
  '台州市': [121.034, 28.866], '湖州市': [119.947, 30.749], '嘉兴市': [120.726, 30.622],
  '温州市': [120.734, 28.219], '宁波市': [121.415, 29.828],
};

const map = new Map({
  container: 'map',
  tooltip: ({ layer, properties }) => layer.id === 'cities' ? String(properties?.name ?? '') : null,
  map: (container) =>
    new window.AMap.Map(container, {
      center: [120.5, 29.1], zoom: 7,
      viewMode: '2D',
      mapStyle: 'amap://styles/whitesmoke',
    }),
});
await map.ready;
const bounds = [[118, 27], [123.15, 31.2]];
const fit = () => map.fitBounds(bounds, { padding: 32 });
fit();

const colors = ['#c9c2e7', '#bdd6e9', '#b4d8d1', '#ead0b6'];
await map.addLayer({
  id: 'cities',
  type: 'polygon',
  featureId: { field: 'gb' },
  pickable: true,
  data: { type: 'FeatureCollection', features: districts },
  fill: ({ properties: { gb } }) => colors[Number(gb.slice(5, 7)) % colors.length],
  stroke: '#615e91',
  strokeWidth: 1,
  hover: { fill: '#f6d5a5', stroke: '#ad6d35' },
  selection: { fill: '#ffb347', stroke: '#994a12' },
});

await map.addLayer({
  id: 'district-labels',
  type: 'text',
  data: {
    type: 'FeatureCollection',
    features: Object.entries(labelCoordinates).map(([name, coordinates]) => ({
      type: 'Feature', properties: { name }, geometry: { type: 'Point', coordinates },
    })),
  },
  text: { field: 'name' },
  fontSize: 13,
  fontWeight: '600',
  fill: '#23364c',
  haloColor: '#ffffff',
  collision: true,
});

await map.addComponent({
  id: 'navigation',
  type: 'control',
  position: 'top-right',
  offsetX: -12,
  offsetY: 12,
  buttons: [
    'zoom-in',
    'zoom-out',
    { id: 'fit', label: '返回区划全景', icon: '↺', onClick: fit },
  ],
});
```
