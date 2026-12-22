# 列式城市标注

将城市要素转为列式表，在文字图层中读取名称字段。

分类: 数据
在线运行: https://l7.antv.vision/zh/examples/arrow-urban-labels/

```js
import { Map, tableFromGeoJSON } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [14, 48],
      zoom: 4.05,
      viewMode: '2D',
      zooms: [3, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});

// GeoNames city locations with names, population counts, and capital flags.
const data = await fetch('https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr').then((response) => response.json());

const table = tableFromGeoJSON({
  ...data,
  features: data.features.filter(({ properties }) => properties.population > 2_800_000),
});

await map.addLayer({
  id: 'text',
  type: 'text',
  data: table,
  text: { field: 'name' },
  fontSize: 15,
  fill: '#f7e7b7',
  haloColor: '#1d2e45',
});
```
