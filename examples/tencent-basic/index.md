# West Lake’s causeways on Tencent Maps

Follow the Su and Bai causeways past labeled landmarks in Hangzhou’s West Lake.

Category: Basemaps
Run online: https://l7.antv.vision/examples/tencent-basic/

```js
import { Map } from '@antv/l7';

// Public browser key from the L7 2.x examples. Use your own key when deploying.
const key = 'VZ2BZ-EZ7KZ-D4RXM-TZQDP-Q3PQH-TVF5L';
const TMap = await new Promise((resolve, reject) => {
  const script = document.createElement('script');
  window.initTencentMap = () => resolve(window.TMap);
  script.onerror = () => reject(new Error('Could not load Tencent Maps GL JS API.'));
  script.src = `https://map.qq.com/api/gljs?v=1.exp&key=${key}&callback=initTencentMap`;
  document.head.append(script);
});

// The causeways are simplified and use Tencent Maps' GCJ-02 coordinates.
const causeways = [
  ['#167f74', [
    [120.1355, 30.2511], [120.1364, 30.2489], [120.1371, 30.2471],
    [120.1380, 30.2443], [120.1391, 30.2408], [120.1398, 30.2381], [120.1412, 30.2347],
  ]],
  ['#92521f', [
    [120.1462, 30.2521], [120.1472, 30.2538], [120.1488, 30.2555],
    [120.1502, 30.2569], [120.1518, 30.2585],
  ]],
];
const landmarks = [
  ['曲院风荷', [120.1355, 30.2511], [120.1319, 30.2515]],
  ['苏堤南口', [120.1412, 30.2347], [120.1373, 30.2341]],
  ['平湖秋月', [120.1462, 30.2521], [120.1437, 30.2507]],
  ['断桥', [120.1518, 30.2585], [120.1542, 30.2586]],
  ['三潭印月', [120.1455, 30.2390], [120.1493, 30.2389]],
];
const map = new Map({
  container: 'map',
  map: (container) => new TMap.Map(container, {
    center: new TMap.LatLng(30.247, 120.144),
    zoom: 14,
    mapStyleId: 'style1',
    showControl: false,
  }),
});

const paths = {
  type: 'FeatureCollection',
  features: causeways.map(([color, coordinates]) => ({
    type: 'Feature', properties: { color }, geometry: { type: 'LineString', coordinates },
  })),
};
await map.addLayer({ id: 'causeway-outline', type: 'line', data: paths, strokeWidth: 8, stroke: '#fffdf1' });
await map.addLayer({ id: 'causeways', type: 'line', data: paths, strokeWidth: 4.5, stroke: { field: 'color' } });
await map.addLayer({
  id: 'landmarks',
  type: 'point',
  data: {
    type: 'FeatureCollection',
    features: landmarks.map(([name, coordinates]) => ({
      type: 'Feature', properties: { name }, geometry: { type: 'Point', coordinates },
    })),
  },
  radius: 5.5,
  fill: '#146c61',
  stroke: '#fffdf1',
  strokeWidth: 2.5,
});
await map.addLayer({
  id: 'labels',
  type: 'text',
  data: {
    type: 'FeatureCollection',
    features: landmarks.map(([name, , coordinates]) => ({
      type: 'Feature', properties: { name }, geometry: { type: 'Point', coordinates },
    })),
  },
  text: { field: 'name' },
  fontSize: 15,
  fontWeight: 'bold',
  fill: '#144e49',
  haloColor: '#fffdf1',
});
await map.addComponent({ id: 'zoom', type: 'control', offsetX: -12, offsetY: 12 });
```
