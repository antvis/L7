# 认识 L7

L7 是 AntV 的 Web 地理空间可视化引擎。你可以用它在浏览器里标出地点、绘制路径和区域，也可以叠加卫星影像、地形和三维数据。

- [**快速开始** 创建地图并绘制第一个点图层。](https://l7.antv.vision/zh/documentation/quickstart/index.md)
- [**地图 Map** 初始化地图并控制相机。](https://l7.antv.vision/zh/documentation/map/index.md)
- [**接入底图** 在 MapLibre、高德、天地图、百度、腾讯或 Google 地图上叠加业务数据。](https://l7.antv.vision/zh/documentation/basemaps/index.md)
- [**准备数据** 将带经纬度的表格整理为 GeoJSON。](https://l7.antv.vision/zh/documentation/data/geojson/index.md)
- [**分析空间数据** 测量、裁剪或统计 GeoJSON，再将结果上图。](https://l7.antv.vision/zh/documentation/analysis/index.md)
- [**选择图层** 查看支持的图层类型与对应的数据格式。](https://l7.antv.vision/zh/documentation/layers/index.md)

## 技术架构

应用通过 `Map` 组织地图图层、数据与组件。L7 使用 luma.gl 渲染；接入第三方底图时，L7 会与底图同步相机。

<!-- l7-architecture -->

## 一张 L7 地图由什么组成

| 概念 | 用途 | 示例 |
| --- | --- | --- |
| 地图 `Map` | 把画布、视角和交互绑定到一个 HTML 容器 | 进入页面时定位杭州并缩放到城区 |
| 底图 | 提供道路、边界、地名等地理背景 | 用 MapLibre 加载地图样式，也可只用 L7 自带的视图 |
| 图层 | 读取一份数据，决定怎么画 | 用散点标出站点，用线展示线路，用填色区分行政区 |
| 组件 | 在图层上提供操作入口或展示信息 | 缩放按钮、比例尺和点击点位后出现的弹窗 |

以公交站点为例，先把经纬度和站名整理为 [GeoJSON](https://l7.antv.vision/zh/documentation/data/geojson/index.md)，再用[点图层](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#point)绘制站点。用户点击站点时，图层通过[拾取回调](https://l7.antv.vision/zh/documentation/advanced/picking/index.md)返回站名，交给[弹窗](https://l7.antv.vision/zh/documentation/components/configuration/index.md#popup)显示。

例如在已有地图上加载公交站点文件。

```javascript
await map.addLayer({ id: 'bus-stops', type: 'point', data: '/bus-stops.geojson' });
```

已有项目可以对照 [2.x 迁移指南](https://l7.antv.vision/zh/documentation/migration/index.md)。

## `version`

`version: string` 是当前加载的 `@antv/l7` 版本。反馈可复现问题时，可一并提供此版本。

```typescript
import { version } from '@antv/l7';
console.log(version);
```

> 这套文档对应 L7 3.0 的 `Map` 和配置式图层 API。
