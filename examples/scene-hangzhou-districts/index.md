# Hangzhou’s county-level divisions

Explore Hangzhou’s districts, counties, and county-level city using Tianditu GeoJSON.

Category: Map scenes
Run online: https://l7.antv.vision/examples/scene-hangzhou-districts/

```js
import { Map } from '@antv/l7';

// 天地图行政区域可视化导出的 CGCS2000 经纬度，GeoJSON 通过 TopThink CDN 加载。
// Tianditu county and district boundaries for Hangzhou.
const response = await fetch('https://jsdelivr.topthink.com/npm/@lzxue/l7-tianditu-data@0.2.0/cities/330100/counties.json');
if (!response.ok) throw new Error(`加载天地图行政区划失败（HTTP ${response.status}）`);
const { features: districts } = await response.json();
const labelCoordinates = {
  '建德市': [119.492, 29.57], '上城区': [120.233, 30.307], '萧山区': [120.228, 30.035],
  '拱墅区': [120.165, 30.339], '西湖区': [120.067, 30.149], '滨江区': [120.186, 30.181],
  '桐庐县': [119.47, 29.876], '淳安县': [118.989, 29.682], '临安区': [119.187, 30.146],
  '临平区': [120.262, 30.446], '钱塘区': [120.509, 30.325], '余杭区': [119.925, 30.344],
  '富阳区': [119.914, 29.991],
};

const map = new Map({
  container: 'map',
  tooltip: ({ layer, properties }) => layer.id === 'districts' ? String(properties?.name ?? '') : null,
  map: (container) =>
    new window.AMap.Map(container, {
      center: [119.5, 29.9], zoom: 9,
      viewMode: '2D',
      mapStyle: 'amap://styles/whitesmoke',
    }),
});
await map.ready;
const bounds = [[118.3, 29.15], [120.75, 30.58]];
const fit = () => map.fitBounds(bounds, { padding: 32 });
fit();

const colors = ['#c9c2e7', '#bdd6e9', '#b4d8d1', '#ead0b6'];
await map.addLayer({
  id: 'districts',
  type: 'polygon',
  featureId: { field: 'gb' },
  pickable: true,
  data: { type: 'FeatureCollection', features: districts },
  fill: ({ properties: { gb } }) => colors[Number(gb.slice(-2)) % colors.length],
  stroke: '#526c91',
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
