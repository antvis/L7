# 响应容器尺寸

点击 Resize 改变容器宽度，查看画布自动适配。

分类: 底图
在线运行: https://l7.antv.vision/zh/examples/camera-responsive/

```js
import { Map } from '@antv/l7';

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
  id: 'point',
  type: 'point',
  // GeoNames city locations with names, population counts, and capital flags.
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  radius: 4,
  fill: '#8be8d5',
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'bottom-left',
  offsetX: 14,
  offsetY: -14,
  buttons: [
    {
      id: 'resize',
      label: 'Toggle map width',
      icon: 'Resize',
      onClick: ({ map }) => {
        const container = map.getContainer();
        container.style.width = container.style.width ? '' : '72%';
      },
    },
  ],
});
```
