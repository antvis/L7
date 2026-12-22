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

在项目目录安装 L7 3.x Skill。

```sh
npx skills add https://github.com/antvis/L7/tree/v3/skills/antv-l7
```

对编程智能体说“用 `$antv-l7` 绘制这份 GeoJSON，点击要素时显示弹窗”。

## 📋 功能清单

| 分类 | 名称 | 用途和说明 |
| --- | --- | --- |
| 底图 | 无底图（`none`） | 在内置 Web 墨卡托视图中绘制自己的图层。 |
| 底图 | 平面坐标（`cartesian`） | 用本地 `[x, y]` 坐标绘制室内图、园区平面图等。 |
| 底图 | 地球（`globe`） | 在交互式球面上展示全球分布和长距离航线。 |
| 底图 | MapLibre GL JS | 使用 MapLibre 样式显示街道或卫星影像底图。 |
| 底图 | Mapbox GL JS | 使用 Mapbox 访问令牌加载 Mapbox 样式。 |
| 底图 | 高德地图 | 使用应用密钥接入高德 SDK，底图采用 GCJ-02 坐标。 |
| 底图 | 天地图 | 用天地图密钥和 `tdtStyle` 在 MapLibre 中加载矢量、影像或地形底图及注记。 |
| 底图 | 自定义 XYZ 瓦片 | 在 MapLibre 中配置自己的栅格瓦片源，用于离线或内网底图。 |
| 图层 | 点（`point`） | 用圆点表示站点、事件等地理位置。 |
| 图层 | 线（`line`） | 绘制道路、河流等路径。 |
| 图层 | 大圆弧线（`arc`） | 沿大圆路径连接地点，可在 Mercator 和 Globe 上设置弧高。 |
| 图层 | 面（`polygon`） | 为区域填色，或将建筑轮廓从 `Z=0` 挤出至 `elevation` 指定的高程（米）。 |
| 图层 | S2 格网（`s2`） | 按预计算的 S2 Cell ID 在 Web 墨卡托或球面视图上绘制格子，支持着色和拾取。 |
| 图层 | 图标（`icon`） | 使用单张图标或图标图集标记地点。 |
| 图层 | 文字（`text`） | 在地图上标注地点名称、数值或其他属性。 |
| 图层 | 遮罩（`mask`） | 裁剪目标图层，保留多边形内部或外部的内容。 |
| 图层 | 热力图（`heatmap`） | 用颜色表示点密度或加权密度，定位热点。 |
| 图层 | 网格（`grid`） | 按方格统计点数或权重总和。 |
| 图层 | 蜂窝（`hexagon`） | 按六边形统计点数或权重总和。 |
| 图层 | 点聚类（`cluster`） | 将临近的点合并成点簇，随缩放调整聚类结果。 |
| 图层 | 图片（`bitmap`） | 叠加单张带地理定位的图片。 |
| 图层 | 栅格瓦片（`raster-tile`） | 叠加 XYZ 影像或其他栅格瓦片。 |
| 图层 | 矢量瓦片（`mvt`） | 设置 MVT 要素的样式，并支持要素拾取。 |
| 图层 | COG 影像（`cog`） | 直接读取并展示云优化 GeoTIFF 影像。 |
| 图层 | 三维柱（`column`） | 用方柱或圆柱比较各点位的数值。`elevation` 为柱顶高程，`radius` 为底面中心到边的距离，均以米为单位。 |
| 图层 | 地形（`terrain`） | 用高程数据构建地表，可叠加影像贴图。 |
| 图层 | 地形瓦片（`terrain-tile`） | 在内置 Globe 和 Web 墨卡托视图中随相机移动加载高程瓦片，可叠加卫星影像。 |
| 图层 | 三维模型（`model`） | 在指定地理位置放置三维模型。 |
| 图层 | 点云（`point-cloud`） | 展示 LiDAR 扫描等三维点云。 |
| 图层 | 轨迹（`trips`） | 按时间戳回放车辆、航班等移动轨迹。 |
| 图层 | 风场（`wind`） | 根据网格采样数据驱动粒子，展示风速和风向。 |
| 数据源 | GeoJSON | 点、线、面要素可通过 `FeatureCollection`、URL 或 UTF-8 编码的 `Uint8Array` 传入。 |
| 数据源 | L7 `DataTable`（GeoArrow） | 用 `tableFromGeoJSON` 将 GeoJSON 转成基于 Arrow 的列式表，供多个图层复用。 |
| 数据源 | PNG、JPEG 等图片 | 用图片 URL 和地理范围或四角坐标配置 `bitmap`，也可用图片作为 `terrain` 的贴图。 |
| 数据源 | XYZ 栅格瓦片 | 为 `raster-tile` 提供含 `{z}`、`{x}`、`{y}` 的瓦片 URL 模板。 |
| 数据源 | MVT 矢量瓦片（PBF） | 用 `data.tiles` 指定瓦片 URL 模板。多个绘制层传入同一个 `data` 对象即可共享瓦片。用 `sourceLayer` 选择瓦片中的图层。 |
| 数据源 | COG 影像（WGS84） | 为 `cog` 提供云优化 GeoTIFF 的 URL 或解码后的 RGBA 像素数据。 |
| 数据源 | DEM COG（WGS84）与高程网格 | 为 `terrain` 提供 DEM COG 的 URL 或规则高程网格。 |
| 数据源 | Terrarium 高程瓦片（PNG） | 将 XYZ URL 模板作为 `terrain-tile` 的 `data`，可通过 `image` 配置同一 XYZ 网格的影像模板。 |
| 数据源 | glTF、GLB 与内存网格 | 为 `model` 提供模型 URL 或网格数据，并指定地理锚点。 |
| 数据源 | PLY、LAS、LAZ 与内存点云 | 为 `point-cloud` 提供点云 URL 或点坐标及可选颜色，并指定地理锚点。 |

## 🌍 示例

<table width="100%">
  <tr>
    <td align="center" width="33%"><a href="https://l7.antv.vision/zh/examples/hexbin-earthquakes/"><img src="./site/public/examples/hexbin-earthquakes.webp" alt="按地震次数着色的阿拉斯加蜂窝地图" /><br /><strong>地震蜂窝聚合</strong></a></td>
    <td align="center" width="33%"><a href="https://l7.antv.vision/zh/examples/wind-pacific/"><img src="./site/public/examples/wind-pacific.webp" alt="呈现风向与风速的北太平洋风场粒子" /><br /><strong>北太平洋风场</strong></a></td>
    <td align="center" width="33%"><a href="https://l7.antv.vision/zh/examples/terrain-relief-texture/"><img src="./site/public/examples/terrain-relief-texture.webp" alt="阿尔卑斯山的地形起伏与山脊阴影" /><br /><strong>阿尔卑斯山地形</strong></a></td>
  </tr>
</table>

<div align="center">

[浏览全部在线示例](https://l7.antv.vision/zh/examples/) · [从 L7 2.x 迁移](https://l7.antv.vision/zh/documentation/migration/)

</div>

## 🧩 谁在使用 L7？

- [PrettyMaps](https://prettymaps.hust.cc/) — 在线地图制作工具。
- [历代江山图](https://l7.antv.vision/maps/jiangshan/) — 从战国到民国的交互式历史疆域地图。
- [东坡行旅图](https://l7.antv.vision/maps/sushi/) — 在交互地图上回顾苏轼的生平行迹，阅读代表作品原文。
- [Ant Design Charts](https://github.com/ant-design/ant-design-charts) — React 图表库，使用 L7 实现地图可视化。
- [DataEase](https://github.com/dataease/dataease) — 用于数据分析和制作仪表板的开源 BI 工具。
- [L7 PowerGrid](https://william-xue.github.io/L7-PowerGrid/) — 广东模拟电网交互地图，展示 10,000 个厂站及其连接关系，支持拖动厂站。

## ⚖️ 开源协议

[MIT](https://github.com/antvis/L7/blob/master/LICENSE.md)
