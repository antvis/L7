# 欧洲首都标注

筛选首都并读取名称字段，用文字图层标注。

分类: 图层
在线运行: https://l7.antv.vision/zh/examples/text-capital-labels/

```js
import { Map } from '@antv/l7';

// GeoNames city locations with names, population counts, and capital flags.
const data = await fetch('https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr').then((response) => response.json());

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

await map.addLayer({
  id: 'text',
  type: 'text',
  data: { ...data, features: data.features.filter(({ properties }) => properties.capital) },
  text: { field: 'name' },
  fontSize: 13,
  fill: '#f9dbaf',
  haloColor: '#233346',
});
```
