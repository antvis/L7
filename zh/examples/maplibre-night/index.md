# 印度半岛城市夜间地图

在深色底图上对比孟买、海得拉巴、班加罗尔、金奈和科钦的位置，点击金色标记查看城市名称。

分类: 底图
在线运行: https://l7.antv.vision/zh/examples/maplibre-night/

```js
import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Natural Earth v5.1.2 populated places at 1:50m.
const cities = [
  ['Mumbai', [72.875839, 19.068408]],
  ['Hyderabad', [78.478008, 17.401929]],
  ['Bengaluru', [77.558064, 12.971941]],
  ['Chennai', [80.278053, 13.091934]],
  ['Kochi', [76.22197, 10.016953]],
];

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      bounds: [[72.3, 7.8], [81.3, 19.8]],
      fitBoundsOptions: { padding: 32 },
      attributionControl: { compact: false },
      minZoom: 3.5,
      maxPitch: 0,
      renderWorldCopies: false,
      style: 'https://tiles.openfreemap.org/styles/fiord',
    }),
});

await map.addComponent({
  id: 'city-name', type: 'popup', coordinates: [0, 0], content: '', visible: false, offsetY: -10,
});

await map.addLayer({
  id: 'cities',
  type: 'point',
  data: {
    type: 'FeatureCollection',
    features: cities.map(([name, coordinates]) => ({
      type: 'Feature', properties: { name }, geometry: { type: 'Point', coordinates },
    })),
  },
  radius: 5,
  fill: '#ffd185',
  onClick: ({ featureIndex, properties }) => {
    void map.updateComponent('city-name', {
      coordinates: cities[featureIndex][1], content: properties.name, visible: true,
    });
  },
});
```
