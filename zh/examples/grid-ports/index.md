# 沿海港口方格

用色阶展示每格的港口数。点击方格查看具体数量。

分类: 图层
在线运行: https://l7.antv.vision/zh/examples/grid-ports/

```js
import { Map } from '@antv/l7';

// Adapted from deck.gl GridLayer: https://deck.gl/docs/api-reference/aggregation-layers/grid-layer

const format = new Intl.NumberFormat('en');
let popup;
const map = new Map({
  container: 'map',
  onClick: ({ coordinate, pickInfo }) => {
    if (!popup) return;
    if (!coordinate || !pickInfo) {
      popup.update({ visible: false });
      return;
    }
    const count = pickInfo.properties.count;
    const content = `Ports: ${format.format(count)}`;
    popup.update({ coordinates: coordinate, content, visible: true });
  },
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

popup = await map.addComponent({
  id: 'cell-details', type: 'popup', coordinates: [0, 0], content: '', visible: false,
});

await map.addLayer({
  id: 'grid',
  type: 'grid',
  // NGA World Port Index points with port names, ranks, and types.
  data: 'https://mdn.alipayobjects.com/afts/file/5HHhSb9glyoAAAAAZ0AAAAgAetugAQFr',
  cellSizeMeters: 125_000,
  fill: {
    field: 'count',
    scale: {
      type: 'threshold',
      domain: [2, 4, 7],
      range: ['#31777e', '#51a69c', '#95d39a', '#ffdc93'],
    },
  },
  stroke: '#132e35',
  strokeWidth: 1,
  opacity: 0.85,
  pickable: true,
});
```
