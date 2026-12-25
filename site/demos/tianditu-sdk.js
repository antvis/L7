import { Map } from '@antv/l7';

// 生产环境请切换为自己的天地图 JavaScript API 密钥。
const token = 'b72aa81ac2b3cae941d1eb213499e15e';
const T = window.T?.Map ? window.T : await new Promise((resolve, reject) => {
  const script = document.createElement('script');
  script.onload = () => {
    if (window.T?.Map) resolve(window.T);
    else reject(new Error('天地图 JavaScript API 初始化失败。'));
  };
  script.onerror = () => reject(new Error('天地图 JavaScript API 加载失败。'));
  script.src = `https://api.tianditu.gov.cn/api?v=4.0&tk=${token}`;
  document.head.append(script);
});

const landmarks = [
  ['景山万春亭', [116.3908, 39.9246]],
  ['故宫太和殿', [116.3907, 39.9177]],
  ['午门', [116.3908, 39.9128]],
  ['天安门', [116.3913, 39.9074]],
];
const palace = [
  [116.3860, 39.9124], [116.3953, 39.9124], [116.3955, 39.9216],
  [116.3861, 39.9216], [116.3860, 39.9124],
];

const basemap = new T.Map(document.getElementById('map'));
basemap.centerAndZoom(new T.LngLat(116.391, 39.916), 14);
basemap.enableScrollWheelZoom();

const map = new Map({ map: basemap });

await map.addLayer({
  id: 'palace',
  type: 'polygon',
  data: {
    type: 'FeatureCollection',
    features: [{ type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [palace] } }],
  },
  fill: '#2563eb42',
  stroke: '#2563eb',
  strokeWidth: 2,
});

await map.addLayer({
  id: 'central-axis',
  type: 'line',
  data: {
    type: 'FeatureCollection',
    features: [{
      type: 'Feature', properties: {},
      geometry: { type: 'LineString', coordinates: landmarks.map(([, point]) => point) },
    }],
  },
  stroke: '#1e40af',
  strokeWidth: 3,
});

const points = {
  type: 'FeatureCollection',
  features: landmarks.map(([name, coordinates]) => ({
    type: 'Feature', properties: { name }, geometry: { type: 'Point', coordinates },
  })),
};
await map.addLayer({
  id: 'landmarks',
  type: 'point',
  data: points,
  radius: 7,
  fill: '#1d4ed8',
  stroke: '#ffffff',
  strokeWidth: 2,
  pickable: true,
  onClick: ({ coordinate, properties }) => {
    if (!coordinate || !properties) return;
    const info = document.createElement('div');
    info.textContent = String(properties.name);
    basemap.openInfoWindow(new T.InfoWindow(info), new T.LngLat(...coordinate));
  },
});

await map.addLayer({
  id: 'labels',
  type: 'text',
  data: points,
  text: { field: 'name' },
  offset: [12, 0],
  anchor: [0, 0.5],
  fontSize: 14,
  fontWeight: 'bold',
  fill: '#172554',
  haloColor: '#ffffff',
});
