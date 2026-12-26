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

用 [Map](https://l7.antv.vision/zh/documentation/map/) 创建地图、调整视角，把数据图层和交互工具放在一起。

### 底图

L7 支持 [7+ 种常用底图服务与 SDK](https://l7.antv.vision/zh/documentation/basemaps/)。可以选择街道、卫星影像或地形底图，也可以用内置视图展示全球航线或室内平面图。

> [!WARNING]
> **国内底图合规支持：** 可接入高德地图、天地图、百度地图和腾讯地图。公开发布前请核对服务授权、署名及适用的审图要求。

<p>
  <a href="https://l7.antv.vision/zh/examples/camera-globe-cities/"><img src="./site/public/examples/camera-globe-cities.webp" width="360" alt="球面视图中的美国州界和城市连线" /></a>
  <a href="https://l7.antv.vision/zh/examples/tianditu-sdk/"><img src="./site/public/examples/tianditu-sdk.webp" width="360" alt="天地图 JavaScript API 上的川滇地震" /></a>
</p>

### 数据

L7 支持 [10+ 种 GIS 业界常用数据格式](https://l7.antv.vision/zh/documentation/data/)，可以把站点、区域边界、遥感影像和三维模型叠加在同一张地图上。

- **矢量：** GeoJSON、GeoArrow（`DataTable`）、MVT（PBF）。
- **影像与高程：** PNG、JPEG、XYZ 栅格瓦片、云优化 GeoTIFF（COG）、DEM COG、高程网格、Terrarium 高程瓦片。
- **三维：** glTF、GLB、PLY、LAS、LAZ，以及内存网格和点云。

### 空间分析

L7 提供 [22+ 项空间分析功能](https://l7.antv.vision/zh/documentation/analysis/)，可以查找最近的站点、统计各区域的事件数量，或找出热点，再把结果画到地图上。

### 图层

L7 内置 [23+ 种图层](https://l7.antv.vision/zh/documentation/layers/)。可以标出站点、路线和区域，用热力图看分布，也可以展示三维地形、回放车辆轨迹或绘制动态风场。

<p>
  <a href="https://l7.antv.vision/zh/examples/scene-nyc-taxi-buildings/"><img src="./site/public/examples/scene-nyc-taxi-buildings.webp" width="360" alt="纽约出租车轨迹叠加在三维建筑上" /></a>
  <a href="https://l7.antv.vision/zh/examples/scene-typhoon-yagi-replay/"><img src="./site/public/examples/scene-typhoon-yagi-replay.webp" width="360" alt="台风摩羯路径回放" /></a>
</p>

### 组件

用[地图组件](https://l7.antv.vision/zh/documentation/components/)添加缩放按钮、比例尺和地点弹窗，也可以让用户在地图上圈选区域、测量距离和面积。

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
- [3D 月球地图](https://moon.hust.cc/) — 基于 L7 3.0 球面视图的交互式月球地图，展示 NASA 影像、LOLA 高程数据，以及阿波罗和月球号任务的着陆点。

欢迎提交 PR，我们会把好的项目推荐给 AntV 的社区用户。

## ⚖️ 开源协议

[MIT](https://github.com/antvis/L7/blob/master/LICENSE.md)
