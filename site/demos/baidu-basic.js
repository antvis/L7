import { Map } from '@antv/l7';

// Public browser key from the L7 2.x examples. Use your own key when deploying.
const key = 'ShSrOHgrilK8rvaXV6kHC8vwxgnvF3CV';
const BMapGL = await new Promise((resolve, reject) => {
  const script = document.createElement('script');
  window.initBaiduMap = () => resolve(window.BMapGL);
  script.onerror = () => reject(new Error('Could not load Baidu Maps WebGL JS API.'));
  script.src = `https://api.map.baidu.com/api?type=webgl&v=1.0&ak=${key}&callback=initBaiduMap`;
  document.head.append(script);
});

// The footprints and central axis are simplified and use BD-09 coordinates.
const landmarks = [
  ['景山', [116.4028, 39.9321]],
  ['故宫', [116.4031, 39.9244]],
  ['天安门', [116.4037, 39.9150]],
  ['正阳门', [116.4040, 39.9062]],
  ['永定门', [116.4046, 39.8789]],
];
const palace = [
  [116.3982, 39.9197], [116.4077, 39.9199], [116.4073, 39.9293],
  [116.3979, 39.9291], [116.3982, 39.9197],
];
const map = new Map({
  container: 'map',
  map: (container) => {
    const basemap = new BMapGL.Map(container);
    basemap.centerAndZoom(new BMapGL.Point(116.405, 39.9055), 13.3);
    basemap.enableScrollWheelZoom();
    return basemap;
  },
});

await map.addLayer({
  id: 'palace',
  type: 'polygon',
  data: {
    type: 'FeatureCollection',
    features: [{ type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [palace] } }],
  },
  getFillColor: '#e4a43c65',
});
await map.addLayer({
  id: 'central-axis',
  type: 'line',
  data: {
    type: 'FeatureCollection',
    features: [{
      type: 'Feature', properties: {},
      geometry: { type: 'LineString', coordinates: landmarks.map(([, coordinates]) => coordinates) },
    }],
  },
  getWidth: 4,
  getColor: '#ad382a',
});
await map.addLayer({
  id: 'landmarks',
  type: 'point',
  data: {
    type: 'FeatureCollection',
    features: landmarks.map(([name, coordinates]) => ({
      type: 'Feature', properties: { name }, geometry: { type: 'Point', coordinates },
    })),
  },
  getRadius: 6.5,
  getFillColor: '#ad382a',
  getStrokeColor: '#fff4d2',
  getStrokeWidth: 2.5,
});
await map.addLayer({
  id: 'labels',
  type: 'text',
  data: {
    type: 'FeatureCollection',
    features: landmarks.map(([name, [lng, lat]]) => ({
      type: 'Feature', properties: { name },
      geometry: { type: 'Point', coordinates: [lng + 0.008, lat] },
    })),
  },
  getText: { field: 'name' },
  getSize: 15,
  fontWeight: 'bold',
  getColor: '#6b201a',
  outlineColor: '#fff8e8',
});
await map.addComponent({ id: 'zoom', type: 'control', offsetX: -12, offsetY: 12 });
