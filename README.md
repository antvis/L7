**English** | [简体中文](./README.zh-CN.md)

<div align="center">
  <h1>L7, Bring Geospatial Data to Life 🌍</h1>
  <p>A high-performance engine for geospatial visual analytics, built for compliance, simplicity, and clarity.</p>

  <a href="https://github.com/antvis/L7/actions/workflows/build.yml?query=branch%3Av3"><img src="https://github.com/antvis/L7/actions/workflows/build.yml/badge.svg?branch=v3" alt="v3 build status" /></a>
  <a href="https://www.npmjs.com/package/@antv/l7?activeTab=versions"><img src="https://img.shields.io/npm/v/@antv/l7?style=flat&amp;label=npm%20latest" alt="Latest version on npm" /></a>
  <a href="https://www.npmjs.com/package/@antv/l7"><img src="https://img.shields.io/npm/dm/@antv/l7?style=flat" alt="Monthly npm downloads" /></a>
  <a href="https://github.com/antvis/L7/blob/master/LICENSE.md"><img src="https://img.shields.io/badge/license-MIT-green?style=flat" alt="MIT license" /></a>
  <a href="https://github.com/antvis/L7/issues"><img src="https://img.shields.io/github/issues/antvis/L7?style=flat" alt="GitHub Issues" /></a>
</div>

L7 is AntV’s open-source geospatial visualization engine. Use WebGL 2 to bring vector features, satellite imagery, and 3D data together on a map in the browser.

<p align="center">
  <img src="./site/public/readme-hero.webp" width="100%" alt="Two L7 maps showing transpacific routes on a globe and 3D buildings in New York City" />
</p>

<p align="center">
  <a href="https://l7.antv.vision/documentation/">Documentation</a> ·
  <a href="https://l7.antv.vision/api/">API Reference</a> ·
  <a href="https://l7.antv.vision/examples/">Examples</a> ·
  <a href="https://l7.antv.vision/documentation/skill/">Agent Skill</a>
</p>

## ✨ Features

<table width="100%">
  <tr>
    <td width="33%" valign="top">
      <h3>🗺️ Map compliance in China</h3>
      <p>Connect to official map services like AMap and Tianditu to help meet local compliance requirements for projects in China.</p>
      <a href="https://l7.antv.vision/documentation/basemaps/">Explore basemaps and built-in views →</a>
    </td>
    <td width="33%" valign="top">
      <h3>🛰️ Multiple spatial data sources</h3>
      <p>Load GeoJSON and vector or raster tiles, read COG imagery and LiDAR point clouds directly, and combine them on one map.</p>
      <a href="https://l7.antv.vision/documentation/data/">Explore data sources →</a>
    </td>
    <td width="33%" valign="top">
      <h3>🎨 Combine basemaps and layers</h3>
      <p>Choose a street, satellite, or terrain basemap. Overlay points, lines, and polygons, animate wind, or replay vehicle routes.</p>
      <a href="https://l7.antv.vision/documentation/layers/">Explore layers →</a>
    </td>
  </tr>
  <tr>
    <td width="33%" valign="top">
      <h3>📊 Point aggregation</h3>
      <p>Find hotspots with a heatmap or compare counts in square or hexagonal cells. Group nearby points into clusters as you zoom out.</p>
      <a href="https://l7.antv.vision/documentation/layers/aggregation/">Explore aggregation layers →</a>
    </td>
    <td width="33%" valign="top">
      <h3>⛰️ Terrain and 3D data</h3>
      <p>Build terrain from elevation data and drape satellite imagery over it. Place glTF models or display point clouds from laser scans.</p>
      <a href="https://l7.antv.vision/documentation/layers/3d/">Explore 3D layers →</a>
    </td>
    <td width="33%" valign="top">
      <h3>🖱️ Picking and controls</h3>
      <p>Click or hover to read a feature’s attributes and show its name or value in a popup. Add zoom buttons and a scale bar to the map.</p>
      <a href="https://l7.antv.vision/documentation/advanced/picking/">Learn about feature picking →</a>
    </td>
  </tr>
</table>

## 🚀 Quick start

Open the [port map](https://l7.antv.vision/examples/basemap-none/) to plot Natural Earth port locations in L7’s built-in view. Select **Show code**, change `getRadius`, and select **Run** to see the marker sizes change.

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

## 🌍 Examples

<table width="100%">
  <tr>
    <td align="center" width="33%"><a href="https://l7.antv.vision/examples/hexbin-earthquakes/"><img src="./site/public/examples/hexbin-earthquakes.webp" alt="Hexagonal cells in Alaska colored by earthquake count" /><br /><strong>Earthquake hexbins</strong></a></td>
    <td align="center" width="33%"><a href="https://l7.antv.vision/examples/wind-pacific/"><img src="./site/public/examples/wind-pacific.webp" alt="Particles showing wind speed and direction over the North Pacific" /><br /><strong>North Pacific wind</strong></a></td>
    <td align="center" width="33%"><a href="https://l7.antv.vision/examples/terrain-relief-texture/"><img src="./site/public/examples/terrain-relief-texture.webp" alt="Shaded relief showing mountain ridges in the Alps" /><br /><strong>Terrain in the Alps</strong></a></td>
  </tr>
</table>

[Browse all live examples](https://l7.antv.vision/examples/) · [Migrate from L7 2.x](https://l7.antv.vision/documentation/migration/)

## ⚖️ License

[MIT](https://github.com/antvis/L7/blob/master/LICENSE.md)
