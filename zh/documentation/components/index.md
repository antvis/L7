# 组件总览

组件为地图提供控件、信息和编辑工具。控件、弹窗、点位标记和比例尺是 DOM 覆盖层，不会出现在导出的 PNG 中。绘制组件通过图层渲染几何图形。

## 选择组件

| 组件 | 显示内容 | 使用场景 |
| --- | --- | --- |
| [`control`](https://l7.antv.vision/zh/documentation/components/configuration/index.md#control) | 缩放、复位或自定义按钮 | 给地图提供常用操作入口 |
| [`popup`](https://l7.antv.vision/zh/documentation/components/configuration/index.md#popup) | 锚定到地图坐标的文本或 DOM 内容 | 展示地标信息或被点击要素的详情 |
| [`marker`](https://l7.antv.vision/zh/documentation/components/configuration/index.md#marker) | 锚定在地图坐标上的图钉或自定义 DOM | 标记或拖动少量关键点；批量点用点图层或图标图层 |
| [`scale`](https://l7.antv.vision/zh/documentation/components/configuration/index.md#scale) | 屏幕长度代表的实际距离 | 帮助读者判断地图上的距离 |
| [`draw`](https://l7.antv.vision/zh/documentation/components/configuration/index.md#draw) | 绘制工具栏和可编辑图形 | 在地图上创建、编辑或测量几何图形 |

## 使用组件

沿用[快速开始](https://l7.antv.vision/zh/documentation/quickstart/index.md)中的 `map`。在右上角放两组按钮：一组缩放，一组复位。

```typescript
await map.addComponent({
  id: 'navigation',
  type: 'control',
  buttons: [['zoom-in', 'zoom-out'], ['reset-view']],
});
```

- [组件配置](https://l7.antv.vision/zh/documentation/components/configuration/index.md)：按类型查最简案例、配置和默认值。
- [Map 上的组件方法](https://l7.antv.vision/zh/documentation/map/index.md#map-%E4%B8%8A%E7%9A%84%E7%BB%84%E4%BB%B6%E6%96%B9%E6%B3%95)：按 ID 添加、查询、更新和移除组件。
