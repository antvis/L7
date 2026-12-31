import { Map } from '@antv/l7';
// 中国省级地图（纸质地图册风格）：分省浅彩填色、省会标注、南海诸岛小窗。
// Province-level China map in a classic paper-atlas style, with a South China Sea inset.
// 数据来源：阿里云 DataV 中国行政区划 GeoJSON（含十段线，符合中国地图发布规范）。
const china = await fetch('https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json').then((r) => r.json());
const provinces = [];
const segments = []; // 十段线：数据中无名称的线段要素
for (const { properties, geometry } of china.features) {
  const coordinates = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates;
  if (properties?.name) {
    provinces.push({
      type: 'Feature', properties: { name: properties.name, ci: provinces.length },
      geometry: { type: 'MultiPolygon', coordinates },
    });
  } else {
    segments.push({
      type: 'Feature', properties: { name: '' },
      geometry: { type: 'MultiPolygon', coordinates },
    });
  }
}
const colors = ['#f4c7c3', '#c9e4ca', '#f7ecc8', '#f6d3a7', '#cfc3e8', '#bcd8ea', '#dcefc8'];
const tints = '0213021201200132302302012112330000'; // 贪心着色结果：相邻省不同色
const capitals = [
  ['北京', 116.4, 39.9], ['天津', 117.2, 39.1], ['上海', 121.47, 31.23], ['重庆', 106.55, 29.56],
  ['石家庄', 114.5, 38.04], ['太原', 112.55, 37.87], ['呼和浩特', 111.65, 40.82], ['沈阳', 123.38, 41.8],
  ['长春', 125.35, 43.88], ['哈尔滨', 126.63, 45.75], ['南京', 118.78, 32.06], ['杭州', 120.15, 30.27],
  ['合肥', 117.28, 31.86], ['福州', 119.3, 26.08], ['南昌', 115.89, 28.68], ['济南', 117.0, 36.65],
  ['郑州', 113.62, 34.75], ['武汉', 114.3, 30.6], ['长沙', 112.94, 28.23], ['广州', 113.26, 23.13],
  ['南宁', 108.33, 22.84], ['海口', 110.35, 20.02], ['成都', 104.06, 30.57], ['贵阳', 106.71, 26.57],
  ['昆明', 102.71, 25.04], ['拉萨', 91.11, 29.97], ['西安', 108.95, 34.27], ['兰州', 103.83, 36.06],
  ['西宁', 101.78, 36.62], ['银川', 106.23, 38.49], ['乌鲁木齐', 87.62, 43.79], ['台北', 121.5, 25.04],
  ['香港', 114.17, 22.3], ['澳门', 113.55, 22.2],
].map(([name, longitude, latitude]) => ({
  type: 'Feature', properties: { name }, geometry: { type: 'Point', coordinates: [longitude, latitude] },
}));
document.getElementById('map').style.background = '#fdfcf8';
const map = new Map({ container: 'map', map: { type: 'none', center: [104.25, 37.9], zoom: 2.75 } });
await map.ready;
await map.addLayer({
  id: 'provinces', type: 'polygon',
  data: { type: 'FeatureCollection', features: provinces },
  fill: ({ properties: { ci } }) => colors[tints[ci]],
  stroke: '#9a8a76', strokeWidth: 0.8,
});
await map.addLayer({
  id: 'capitals', type: 'point',
  data: { type: 'FeatureCollection', features: capitals },
  radius: 2, fill: '#8b1a1a',
});
await map.addLayer({
  id: 'capital-names', type: 'text',
  data: { type: 'FeatureCollection', features: capitals.filter(({ properties }) => !['北京', '天津', '石家庄', '太原', '济南', '郑州', '香港', '澳门', '合肥'].includes(properties.name)) },
  text: { field: 'name' }, fontSize: 8, fill: '#6b5a4a',
});
await map.addLayer({
  id: 'sea-segments', type: 'polygon',
  data: { type: 'FeatureCollection', features: segments },
  fill: '#5a4a32', stroke: '#5a4a32', strokeWidth: 1,
});
// 南海诸岛小窗：第二个独立 L7 场景
const inset = document.createElement('div');
inset.style.cssText = 'position:absolute;right:12px;bottom:12px;width:150px;height:118px;background:#fdfcf8;border:1px solid #9a8a76;';
document.getElementById('map').appendChild(inset);
const caption = document.createElement('div');
caption.style.cssText = 'position:absolute;right:12px;bottom:134px;width:150px;text-align:center;font:700 12px sans-serif;color:#c8402f;';
caption.textContent = '南海诸岛';
document.getElementById('map').appendChild(caption);
const insetMap = new Map({ container: inset, map: { type: 'none', center: [114.5, 12.8], zoom: 2.2 } });
await insetMap.ready;
await insetMap.addLayer({
  id: 'inset-provinces', type: 'polygon',
  data: {
    type: 'FeatureCollection',
    features: provinces.filter(({ properties }) =>
      ['海南省', '广东省', '台湾省', '广西壮族自治区', '云南省', '福建省'].includes(properties.name)),
  },
  fill: '#00000000', stroke: '#9a8a76', strokeWidth: 1,
});
await insetMap.addLayer({
  id: 'inset-segments', type: 'polygon',
  data: { type: 'FeatureCollection', features: segments },
  fill: '#5a4a32', stroke: '#5a4a32', strokeWidth: 1,
});
