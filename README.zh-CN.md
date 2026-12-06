[English](./README.md) | **简体中文**

<div align="center">
  <h1>L7, Bring Geospatial Data to Life 🌍</h1>
  <p>一个高性能的地理空间数据可视分析引擎，合规，简洁，清晰！</p>

  <a href="https://github.com/antvis/L7/actions/workflows/build.yml?query=branch%3Av3"><img src="https://github.com/antvis/L7/actions/workflows/build.yml/badge.svg?branch=v3" alt="v3 构建状态" /></a>
  <a href="https://www.npmjs.com/package/@antv/l7?activeTab=versions"><img src="https://img.shields.io/npm/v/@antv/l7?style=flat&amp;label=npm%20latest" alt="npm 最新版本" /></a>
  <a href="https://www.npmjs.com/package/@antv/l7"><img src="https://img.shields.io/npm/dm/@antv/l7?style=flat" alt="npm 月下载量" /></a>
  <a href="https://github.com/antvis/L7/blob/master/LICENSE.md"><img src="https://img.shields.io/badge/license-MIT-green?style=flat" alt="MIT 开源协议" /></a>
  <a href="https://github.com/antvis/L7/issues"><img src="https://img.shields.io/github/issues/antvis/L7?style=flat" alt="GitHub Issues" /></a>
</div>

L7 是 AntV 的开源地理空间数据可视化引擎。通过 WebGL 2，在浏览器里把矢量要素、遥感影像和三维数据绘制到同一张地图上。

<p align="center">
  <img src="./site/public/readme-hero.webp" width="100%" alt="L7 地图示例，左侧为球面上的跨太平洋航线，右侧为纽约建筑三维地图" />
</p>

<p align="center">
  <a href="https://l7.antv.vision/zh/documentation/">文档</a> ·
  <a href="https://l7.antv.vision/zh/api/">API 参考</a> ·
  <a href="https://l7.antv.vision/zh/examples/">案例</a> ·
  <a href="https://l7.antv.vision/zh/documentation/skill/">Agent Skill</a>
</p>

## ✨ 核心特性

<table width="100%">
  <tr>
    <td width="33%" valign="top">
      <h3>🗺️ 国内地图合规</h3>
      <p>支持接入高德地图、天地图等官方地图服务，帮助国内项目满足地图合规要求。</p>
      <a href="https://l7.antv.vision/zh/documentation/basemaps/">查看底图与内置视图 →</a>
    </td>
    <td width="33%" valign="top">
      <h3>🛰️ 多种空间数据源</h3>
      <p>接入 GeoJSON、矢量和栅格瓦片，直接读取 COG 遥感影像和激光点云，在同一张地图上叠加展示。</p>
      <a href="https://l7.antv.vision/zh/documentation/data/">查看数据源 →</a>
    </td>
    <td width="33%" valign="top">
      <h3>🎨 丰富的底图与图层</h3>
      <p>选用街道、卫星影像或地形底图，叠加点线面，也能展示动态风场、回放车辆轨迹。</p>
      <a href="https://l7.antv.vision/zh/documentation/layers/">查看图层 →</a>
    </td>
  </tr>
  <tr>
    <td width="33%" valign="top">
      <h3>📊 点数据聚合</h3>
      <p>点太密时，用热力图找热点，用方格或蜂窝比较各区域的点数。缩小地图时，也可以把相邻点合并成一簇。</p>
      <a href="https://l7.antv.vision/zh/documentation/layers/aggregation/">探索聚合图层 →</a>
    </td>
    <td width="33%" valign="top">
      <h3>⛰️ 地形与三维数据</h3>
      <p>用高程数据绘制地形，再贴上卫星影像。也可以在地图上放置 glTF 模型，或查看激光扫描得到的点云。</p>
      <a href="https://l7.antv.vision/zh/documentation/layers/3d/">探索三维图层 →</a>
    </td>
    <td width="33%" valign="top">
      <h3>🖱️ 要素拾取与控件</h3>
      <p>点击或悬停时读取地图要素的属性，用弹窗显示名称或数值。缩放按钮和比例尺可以放在地图边上。</p>
      <a href="https://l7.antv.vision/zh/documentation/advanced/picking/">了解要素拾取 →</a>
    </td>
  </tr>
</table>

## 🚀 快速开始

打开[港口分布示例](https://l7.antv.vision/zh/examples/basemap-none/)，用 L7 的内置视图查看 Natural Earth 的港口数据。选择 **显示代码**，修改 `getRadius` 后点击 **运行**，即可看到点大小的变化。

```js
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [14, 48], zoom: 3.2, wrapLongitude: false },
});

await map.addLayer({
  id: 'ports',
  type: 'point',
  data: '/example-data/ports.geojson',
  getRadius: 3.5,
  getFillColor: '#8be1cc',
});
```

<a name="examples"></a>

## 🌍 示例

<table width="100%">
  <tr>
    <td align="center" width="33%"><a href="https://l7.antv.vision/zh/examples/hexbin-earthquakes/"><img src="./site/public/examples/hexbin-earthquakes.webp" alt="按地震次数着色的阿拉斯加蜂窝地图" /><br /><strong>地震蜂窝聚合</strong></a></td>
    <td align="center" width="33%"><a href="https://l7.antv.vision/zh/examples/wind-pacific/"><img src="./site/public/examples/wind-pacific.webp" alt="呈现风向与风速的北太平洋风场粒子" /><br /><strong>北太平洋风场</strong></a></td>
    <td align="center" width="33%"><a href="https://l7.antv.vision/zh/examples/terrain-relief-texture/"><img src="./site/public/examples/terrain-relief-texture.webp" alt="阿尔卑斯山的地形起伏与山脊阴影" /><br /><strong>阿尔卑斯山地形</strong></a></td>
  </tr>
</table>

[浏览全部在线示例](https://l7.antv.vision/zh/examples/) · [从 L7 2.x 迁移](https://l7.antv.vision/zh/documentation/migration/)

## ⚖️ 开源协议

[MIT](https://github.com/antvis/L7/blob/master/LICENSE.md)
