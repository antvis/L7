[English](./README.md) | **简体中文**

<div align="center">
  <h1>L7, Bring Geospatial Data to Life 🌍</h1>
  <p>一个高性能的地理空间数据可视分析引擎，合规，简洁，清晰！</p>

  <a href="https://github.com/antvis/L7/actions/workflows/build.yml?query=branch%3Av3"><img src="https://github.com/antvis/L7/actions/workflows/build.yml/badge.svg?branch=v3" alt="v3 构建状态" /></a>
  <a href="https://coveralls.io/github/antvis/L7?branch=v3"><img src="https://coveralls.io/repos/github/antvis/L7/badge.svg?branch=v3" alt="v3 测试覆盖率" /></a>
  <a href="https://www.npmjs.com/package/@antv/l7?activeTab=versions"><img src="https://img.shields.io/npm/v/@antv/l7?style=flat&amp;label=npm%20latest" alt="npm 最新版本" /></a>
  <a href="https://www.npmjs.com/package/@antv/l7"><img src="https://img.shields.io/npm/dm/@antv/l7?style=flat" alt="npm 月下载量" /></a>
  <a href="https://github.com/antvis/L7/blob/master/LICENSE.md"><img src="https://img.shields.io/badge/license-MIT-green?style=flat" alt="MIT 开源协议" /></a>
  <a href="https://l7.antv.vision/llms.txt"><img src="https://img.shields.io/badge/AI-llms.txt-blue?style=flat" alt="供 AI 阅读的 llms.txt 文档索引" /></a>
  <a href="https://l7.antv.vision/zh/documentation/skill/"><img src="https://img.shields.io/badge/Agent%20Skill-antv--l7-blue?style=flat" alt="antv-l7 Agent Skill" /></a>
</div>

L7 是 AntV 的开源地理空间数据可视化引擎。通过 WebGL 2，在浏览器里把矢量要素、遥感影像和三维数据绘制到同一张地图上。

L7 中的 L 代表 Location，7 代表世界七大洲，寓意能为全球位置数据提供可视分析的能力。

<p align="center">
  <img src=".github/assets/readme/l7-map.webp" width="100%" alt="11 张明暗交错的 L7 地图示例，包含三维建筑、飞机模型、迁徙弧线、热力图和风场粒子" />
</p>

<p align="center">
  <a href="https://l7.antv.vision/zh/documentation/">文档</a> ·
  <a href="https://l7.antv.vision/zh/documentation/advanced/api/">API</a> ·
  <a href="https://l7.antv.vision/zh/examples/">案例</a> ·
  <a href="https://l7.antv.vision/zh/documentation/skill/">Agent Skill</a> ·
  <a href="https://l7.antv.vision/zh/documentation/advanced/webmcp/">WebMCP</a>
</p>

## ✨ 核心特性

<table width="100%">
  <tr>
    <td width="33%" valign="top">
      <h4>🗺️ 国内地图合规</h4>
      <p>支持接入高德地图、天地图等官方地图服务，帮助国内项目满足地图合规要求。</p>
      <a href="https://l7.antv.vision/zh/documentation/basemaps/">查看底图与内置视图 →</a>
    </td>
    <td width="33%" valign="top">
      <h4>🛰️ 多种空间数据源</h4>
      <p>接入 GeoJSON、矢量和栅格瓦片，直接读取 COG 遥感影像和激光点云，在同一张地图上叠加展示。</p>
      <a href="https://l7.antv.vision/zh/documentation/data/">查看数据源 →</a>
    </td>
    <td width="33%" valign="top">
      <h4>🎨 丰富的底图与图层</h4>
      <p>选用街道、卫星影像或地形底图，叠加点线面，也能展示动态风场、回放车辆轨迹。</p>
      <a href="https://l7.antv.vision/zh/documentation/layers/">查看图层 →</a>
    </td>
  </tr>
  <tr>
    <td width="33%" valign="top">
      <h4>📊 空间分析</h4>
      <p>对 GeoJSON 做缓冲、裁剪、空间连接和区域统计，并将结果绘制到地图上。</p>
      <a href="https://l7.antv.vision/zh/documentation/analysis/">查看空间分析 →</a>
    </td>
    <td width="33%" valign="top">
      <h4>⛰️ 地形与三维数据</h4>
      <p>用高程数据绘制地形，再贴上卫星影像。也可以在地图上放置 glTF 模型，或查看激光扫描得到的点云。</p>
      <a href="https://l7.antv.vision/zh/documentation/layers/">探索三维图层 →</a>
    </td>
    <td width="33%" valign="top">
      <h4>🖱️ 要素拾取与控件</h4>
      <p>点击或悬停时读取地图要素的属性，用弹窗显示名称或数值。缩放按钮和比例尺可以放在地图边上。</p>
      <a href="https://l7.antv.vision/zh/documentation/advanced/picking/">了解要素拾取 →</a>
    </td>
  </tr>
</table>

## 🚀 快速开始

通过 MapLibre GL JS 接入 OpenFreeMap 底图，绘制 Natural Earth 港口数据。

```js
import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

const map = new Map({
  container: 'map',
  map: (container) => new MapLibreMap({
    container,
    style: 'https://tiles.openfreemap.org/styles/dark',
    center: [14, 48],
    zoom: 3.2,
  }),
});

await map.addLayer({
  id: 'ports',
  type: 'point',
  data: '/example-data/ports.geojson',
  radius: 3.5,
  fill: '#8be1cc',
});
```

## 🤖 在 AI 中使用

> [!TIP]
> L7 在 AI Agent 友好性上做了大量的优化，在各项生成准确度上非常优秀，非常建议，安装 Skill 用 AI 来快速制作自己的地图想要。

在项目目录安装 L7 3.x Skill。

```sh
npx skills add https://github.com/antvis/L7/tree/v3/skills/antv-l7
```

对编程智能体说“用 `$antv-l7` 绘制这份 GeoJSON，点击要素时显示弹窗”。

## 📖 了解 L7

### Map

[`Map`](https://l7.antv.vision/zh/documentation/map/) 是创建 L7 地图的入口，负责初始化视图、管理图层和组件。地图创建后，可以直接更新图层数据和样式，也可以用 `fitBounds` 对准数据范围、用 `flyTo` 飞到目标位置、用 `pick` 拾取要素，或用 `exportImage` 导出 PNG。

### 底图

[底图](https://l7.antv.vision/zh/documentation/basemaps/) 提供街道、卫星影像或地形等参考背景。L7 支持 **7+ 种业界常用的底图服务与 SDK**，图层会随底图相机同步移动。如果只想突出业务数据，也可以不接入底图 SDK，直接使用内置视图。

> [!WARNING]
> **国内底图合规支持：** L7 支持接入高德地图、百度地图和腾讯地图的 SDK，也能通过 MapLibre 接入天地图，方便国内项目选用符合自身合规要求的底图并叠加业务数据。接入底图不等于应用已合规；公开发布前仍需核对服务授权、署名和适用的审图要求。

- **内置视图：** 无底图的 Web 墨卡托视图（`none`）、适合室内图的局部 XY 平面（`cartesian`），以及适合全球数据的交互式地球（`globe`）。
- **其他接入方式：** 支持 MapLibre GL JS、Mapbox GL JS 和 Google 地图。也可以通过 MapLibre 接入自定义 XYZ 瓦片，或用 `CameraProvider` 对接应用自己的相机。

<p>
  <a href="https://l7.antv.vision/zh/examples/camera-globe-cities/"><img src="./site/public/examples/camera-globe-cities.webp" width="360" alt="球面视图中的美国州界和城市连线" /></a>
  <a href="https://l7.antv.vision/zh/examples/tianditu-terrain/"><img src="./site/public/examples/tianditu-terrain.webp" width="360" alt="带城市与山脉注记的天地图地形底图" /></a>
</p>

### 数据

L7 支持 [10+ 种 GIS 业界常用数据格式](https://l7.antv.vision/zh/documentation/data/)，可在同一张地图上叠加矢量要素、影像、高程和三维数据。同一份 GeoArrow 列式表可以跨图层复用；大范围数据可以按瓦片加载，随地图平移和缩放更新。

- **矢量要素与瓦片：** GeoJSON 对象、URL 或 UTF-8 字节，基于 GeoArrow 的 `DataTable`，以及 MVT 矢量瓦片（PBF）。
- **影像与高程：** 带地理定位的 PNG、JPEG，XYZ 栅格瓦片，云优化 GeoTIFF（COG），以及 DEM COG、高程网格和 Terrarium 高程瓦片。
- **三维数据：** glTF、GLB 模型及内存网格，PLY、LAS、LAZ 文件及内存点云。影像和三维文件的解析器可按需加载。

### 空间分析

L7 提供 [22+ 个空间分析算子](https://l7.antv.vision/zh/documentation/analysis/)，用来回答「离得多远」「落在哪个区域」「哪里最密集」等问题。算子以 GeoJSON 为输入，可脱离地图在浏览器或 Node.js 中运行，结果也可以交给对应的图层展示。

- **测量与缓冲：** 计算距离、线长和面积，或在要素周围生成缓冲区。
- **空间查询与连接：** 查找最近点，判断包含或相交关系，按空间关系关联属性。
- **裁剪与叠加：** 按边界裁剪，求面的交集或差集，或者合并多边形。
- **统计与聚类：** 按行政区或指定半径汇总点位，按方格或蜂窝聚合，或用 DBSCAN 识别点簇。
- **密度、插值与等值线：** 估算点密度，用反距离加权（IDW）估算未知点的值，或从规则网格提取等值线。

沿用快速开始中的地图，为鹿特丹港绘制 25 公里缓冲区：

```js
import { buffer } from '@antv/l7/analysis';

const port = {
  type: 'FeatureCollection',
  features: [{
    type: 'Feature',
    geometry: { type: 'Point', coordinates: [4.14, 51.95] },
    properties: {},
  }],
};

const { data } = await buffer({ source: { data: port }, distance: 25_000 });

await map.addLayer({ id: 'port-buffers', type: 'polygon', data, fill: '#13a88c', opacity: 0.35 });
```

### 图层

[图层](https://l7.antv.vision/zh/documentation/layers/) 决定数据在地图上怎么画。L7 内置 **23+ 种图层**，可以自由叠加，用数据字段驱动颜色、大小和高度，并在支持拾取的图层中响应点击或悬停。

- **要素与标注：** 点、线、大圆弧线、面、S2 格网、图标、文字及遮罩。
- **聚合：** 热力图、方格、蜂窝，以及随缩放变化的点聚类。
- **影像与瓦片：** 地理配准图片、栅格瓦片、MVT 矢量瓦片和 COG 影像。
- **三维与动画：** 三维柱、地形、地形瓦片、模型和点云，以及轨迹回放与风场粒子动画。

<p>
  <a href="https://l7.antv.vision/zh/examples/scene-nyc-taxi-buildings/"><img src="./site/public/examples/scene-nyc-taxi-buildings.webp" width="360" alt="纽约出租车轨迹叠加在三维建筑上" /></a>
  <a href="https://l7.antv.vision/zh/examples/scene-typhoon-yagi-replay/"><img src="./site/public/examples/scene-typhoon-yagi-replay.webp" width="360" alt="台风摩羯路径回放" /></a>
</p>

### 组件

[组件](https://l7.antv.vision/zh/documentation/components/) 为地图提供操作入口和交互工具。通过 `map.addComponent` 添加控件（`control`）以缩放、复位或执行自定义操作，用比例尺（`scale`）显示实际距离，用标记（`marker`）突出地点，或用弹窗（`popup`）展示要素详情。绘制组件（`draw`）还支持绘制和编辑图形、测量距离与面积、吸附顶点和边、撤销重做及导出 GeoJSON。

<p>
  <a href="https://l7.antv.vision/zh/examples/draw-basic/"><img src="./site/public/examples/draw-basic.webp" width="360" alt="地图上的绘制工具栏、交互图形和测量结果" /></a>
</p>

## 🧩 谁在使用 L7？

欢迎提交自己的项目！

- [PrettyMaps](https://prettymaps.hust.cc/) — 在线地图制作工具。
- [历代江山图](https://l7.antv.vision/maps/jiangshan/) — 从战国到民国的交互式历史疆域地图。
- [东坡行旅图](https://l7.antv.vision/maps/sushi/) — 在交互地图上回顾苏轼的生平行迹，阅读代表作品原文。
- [Ant Design Charts](https://github.com/ant-design/ant-design-charts) — React 图表库，使用 L7 实现地图可视化。
- [DataEase](https://github.com/dataease/dataease) — 用于数据分析和制作仪表板的开源 BI 工具。
- [L7 PowerGrid](https://william-xue.github.io/L7-PowerGrid/) — 广东模拟电网交互地图，展示 10,000 个厂站及其连接关系，支持拖动厂站。

## ⚖️ 开源协议

[MIT](https://github.com/antvis/L7/blob/master/LICENSE.md)
