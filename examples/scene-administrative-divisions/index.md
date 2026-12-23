# China administrative divisions

Explore China’s provincial-level divisions and boundary lines using Tianditu GeoJSON.

Category: Map scenes
Run online: https://l7.antv.vision/examples/scene-administrative-divisions/

```js
import { Map } from '@antv/l7';

// 天地图行政区域可视化导出的 CGCS2000 经纬度，GeoJSON 通过 TopThink CDN 加载。
// Tianditu province-level administrative boundaries for China.
const response = await fetch('https://jsdelivr.topthink.com/npm/@lzxue/l7-tianditu-data@0.2.0/provinces.json');
if (!response.ok) throw new Error(`加载天地图行政区划失败（HTTP ${response.status}）`);
const { features } = await response.json();
const districts = features.filter(({ geometry }) => geometry.type === 'MultiPolygon');
const labelCoordinates = {
  '河南省': [113.624, 33.923], '浙江省': [119.942, 29.04], '海南省': [109.67, 19.118],
  '台湾省': [120.805, 23.479], '甘肃省': [95.572, 39.991], '湖北省': [112.474, 31.037],
  '天津市': [117.334, 39.235], '内蒙古自治区': [121.541, 49.565], '广西壮族自治区': [109.189, 23.604],
  '江苏省': [120.088, 32.136], '山东省': [117.738, 36.276], '北京市': [116.398, 40.289],
  '西藏自治区': [86.522, 32.091], '青海省': [93.96, 35.506], '重庆市': [106.306, 29.545],
  '澳门特别行政区': [113.568, 22.147], '吉林省': [126.481, 43.208], '福建省': [118.153, 26.366],
  '广东省': [113.076, 23.746], '上海市': [121.396, 31.096], '江西省': [115.674, 28.173],
  '香港特别行政区': [114.114, 22.446], '黑龙江省': [128.496, 47.004], '山西省': [112.258, 37.551],
  '云南省': [101.019, 24.298], '四川省': [101.858, 30.226], '安徽省': [117.323, 31.202],
  '宁夏回族自治区': [105.894, 37.123], '辽宁省': [123.512, 41.337], '湖南省': [111.233, 28.107],
  '陕西省': [108.179, 33.661], '河北省': [115.35, 38.368], '新疆维吾尔自治区': [85.869, 41.319],
  '贵州省': [107.414, 26.97],
};

const map = new Map({
  container: 'map',
  tooltip: ({ layer, properties }) => layer.id === 'provinces' ? String(properties?.name ?? '') : null,
  map: (container) =>
    new window.AMap.Map(container, {
      center: [104, 30], zoom: 4,
      viewMode: '2D',
      mapStyle: 'amap://styles/whitesmoke',
      showLabel: false,
    }),
});
await map.ready;
const bounds = [[73, 3], [135.5, 54]];
const fit = () => map.fitBounds(bounds, { padding: 24 });
fit();

const colors = ['#bbc9ea', '#abd8d0', '#f3cdab', '#cdc0eb', '#cbdba9', '#f1bec1'];
await map.addLayer({
  id: 'provinces',
  type: 'polygon',
  featureId: { field: 'gb' },
  pickable: true,
  data: { type: 'FeatureCollection', features: districts },
  fill: ({ properties: { gb } }) => colors[Number(gb.slice(3, 5)) % colors.length],
  stroke: '#697b96',
  strokeWidth: 1,
  hover: { fill: '#f6d5a5', stroke: '#ad6d35' },
  selection: { fill: '#ffb347', stroke: '#994a12' },
});

await map.addLayer({
  id: 'boundary-lines',
  type: 'line',
  data: { type: 'FeatureCollection', features: features.filter(({ geometry }) => geometry.type === 'MultiLineString') },
  stroke: '#637b99',
  strokeWidth: 1,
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
  fontSize: 12,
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
    { id: 'fit', label: '返回全国视图', icon: '↺', onClick: fit },
  ],
});
```
