# 全球卫星影像与城市人口

在 全球卫星影像上比较 GeoNames 数据中人口最多的 600 个城市。圆柱高度按人口平方根缩放，点击查看人数。

分类: 场景地图
在线运行: https://l7.antv.vision/zh/examples/scene-night-lights-population/

```js
import { Map } from '@antv/l7';

// Locations and population counts of the 600 most populous cities in the GeoNames snapshot.
const cities = await fetch('https://mdn.alipayobjects.com/afts/file/ac7xRaFaNmgAAAAARYAAAAgAetugAQFr/original').then((response) => response.json());
const map = new Map({
  container: 'map',
  map: { type: 'globe', center: [76, 23], zoom: -0.05, atmosphere: true },
});

await map.addLayer({
  id: 'satellite-imagery', type: 'bitmap',
  // Esri World Imagery reprojected to a global equirectangular image.
  image: 'https://mdn.alipayobjects.com/afts/img/YDJnQ5n-PSkAAAAAgDAAAAgAetugAQFr/original',
  bounds: [-180, -85.05112878, 180, 85.05112878],
});

await map.addComponent({
  id: 'city-population', type: 'popup',
  coordinates: [0, 0], content: '', visible: false, offsetY: -10,
});

const numberFormat = new Intl.NumberFormat(document.documentElement.lang || undefined);
await map.addLayer({
  id: 'population-columns', type: 'column', data: cities,
  shape: 'cylinder',
  radius: ({ properties }) => 20_000 + 11 * Math.sqrt(properties.population),
  elevation: ({ properties }) => 185 * Math.sqrt(properties.population),
  transitions: { elevationScale: { from: 0, duration: 1400 } },
  fill: {
    field: 'population',
    scale: { type: 'sqrt', domain: [500_000, 25_000_000], range: ['#9970ed', '#ff8b82', '#fff3b0'], clamp: true },
  },
  onClick: ({ featureIndex, properties }) => {
    void map.updateComponent('city-population', {
      coordinates: cities.features[featureIndex].geometry.coordinates,
      content: `${properties.name} · ${numberFormat.format(properties.population)}`,
      visible: true,
    });
  },
});

await map.addComponent({
  id: 'navigation', type: 'control', position: 'top-right',
  buttons: ['reset-view'],
});
```
