**English** | [简体中文](./README.zh-CN.md)

<div align="center">
  <h1>L7, Bring Geospatial Data to Life 🌍</h1>
  <p>A high-performance engine for geospatial visual analytics, built for compliance, simplicity, and clarity.</p>

  <a href="https://github.com/antvis/L7/actions/workflows/build.yml?query=branch%3Av3"><img src="https://github.com/antvis/L7/actions/workflows/build.yml/badge.svg?branch=v3" alt="v3 build status" /></a>
  <a href="https://coveralls.io/github/antvis/L7?branch=v3"><img src="https://coveralls.io/repos/github/antvis/L7/badge.svg?branch=v3" alt="v3 test coverage" /></a>
  <a href="https://www.npmjs.com/package/@antv/l7?activeTab=versions"><img src="https://img.shields.io/npm/v/@antv/l7?style=flat&amp;label=npm%20latest" alt="Latest version on npm" /></a>
  <a href="https://www.npmjs.com/package/@antv/l7"><img src="https://img.shields.io/npm/dm/@antv/l7?style=flat" alt="Monthly npm downloads" /></a>
  <a href="https://github.com/antvis/L7/blob/master/LICENSE.md"><img src="https://img.shields.io/badge/license-MIT-green?style=flat" alt="MIT license" /></a>
  <a href="https://l7.antv.vision/llms.txt"><img src="https://img.shields.io/badge/AI-llms.txt-blue?style=flat" alt="llms.txt documentation index for AI" /></a>
  <a href="https://l7.antv.vision/documentation/skill/"><img src="https://img.shields.io/badge/Agent%20Skill-antv--l7-blue?style=flat" alt="antv-l7 Agent Skill" /></a>
</div>

L7 is AntV’s open-source geospatial visualization engine. Use WebGL 2 to bring vector features, satellite imagery, and 3D data together on a map in the browser.

In L7, L stands for Location and 7 represents the seven continents, reflecting its ability to provide visual analytics for location data around the world.

<p align="center">
  <img src=".github/assets/readme/l7-map.webp" width="100%" alt="Eleven light and dark L7 map examples, including 3D buildings, a 3D aircraft, migration arcs, a heatmap, and wind particles" />
</p>

<p align="center">
  <a href="https://l7.antv.vision/documentation/">Documentation</a> ·
  <a href="https://l7.antv.vision/documentation/advanced/api/">API</a> ·
  <a href="https://l7.antv.vision/examples/">Examples</a> ·
  <a href="https://l7.antv.vision/documentation/skill/">Agent Skill</a> ·
  <a href="https://l7.antv.vision/documentation/advanced/webmcp/">WebMCP</a>
</p>

## ✨ Features

<table width="100%">
  <tr>
    <td width="33%" valign="top">
      <h4>🗺️ Map compliance in China</h4>
      <p>Connect to official map services like AMap and Tianditu to help meet local compliance requirements for projects in China.</p>
      <a href="https://l7.antv.vision/documentation/basemaps/">Explore basemaps and built-in views →</a>
    </td>
    <td width="33%" valign="top">
      <h4>🛰️ Multiple spatial data sources</h4>
      <p>Load GeoJSON and vector or raster tiles, read COG imagery and LiDAR point clouds directly, and combine them on one map.</p>
      <a href="https://l7.antv.vision/documentation/data/">Explore data sources →</a>
    </td>
    <td width="33%" valign="top">
      <h4>🎨 Combine basemaps and layers</h4>
      <p>Choose a street, satellite, or terrain basemap. Overlay points, lines, and polygons, animate wind, or replay vehicle routes.</p>
      <a href="https://l7.antv.vision/documentation/layers/">Explore layers →</a>
    </td>
  </tr>
  <tr>
    <td width="33%" valign="top">
      <h4>📊 Spatial analysis</h4>
      <p>Buffer, clip, and spatially join GeoJSON, or summarize points by area. Display the results on a map.</p>
      <a href="https://l7.antv.vision/documentation/analysis/">Explore spatial analysis →</a>
    </td>
    <td width="33%" valign="top">
      <h4>⛰️ Terrain and 3D data</h4>
      <p>Build terrain from elevation data and drape satellite imagery over it. Place glTF models or display point clouds from laser scans.</p>
      <a href="https://l7.antv.vision/documentation/layers/">Explore 3D layers →</a>
    </td>
    <td width="33%" valign="top">
      <h4>🖱️ Picking and controls</h4>
      <p>Click or hover to read a feature’s attributes and show its name or value in a popup. Add zoom buttons and a scale bar to the map.</p>
      <a href="https://l7.antv.vision/documentation/advanced/picking/">Learn about feature picking →</a>
    </td>
  </tr>
</table>

## 🚀 Quick start

Plot Natural Earth port locations on an OpenFreeMap basemap using MapLibre GL JS.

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

## 🤖 Using in AI

Install the L7 3.x skill in your project directory.

```sh
npx skills add https://github.com/antvis/L7/tree/v3/skills/antv-l7
```

Try asking your coding agent, “Use `$antv-l7` to plot this GeoJSON and show a popup on click.”

## 📋 Supported basemaps, layers, and data sources

| Category | Name | Use and notes |
| --- | --- | --- |
| Basemap | No basemap (`none`) | Draw your own layers in the built-in Web Mercator view. |
| Basemap | Cartesian view (`cartesian`) | Draw floor plans, site maps, and other data in local `[x, y]` coordinates. |
| Basemap | Globe (`globe`) | Show global distributions and long-distance routes on an interactive globe. |
| Basemap | MapLibre GL JS | Display street or satellite basemaps from a MapLibre style. |
| Basemap | Mapbox GL JS | Display Mapbox styles with a Mapbox access token. |
| Basemap | AMap | Use the AMap SDK with an application key. The basemap uses GCJ-02 coordinates. |
| Basemap | Tianditu | Use `tdtStyle` with MapLibre and a Tianditu token to display vector, imagery, or terrain basemaps with labels. |
| Basemap | Custom XYZ tiles | Configure your own raster tile source in MapLibre for offline or internal basemaps. |
| Layer | Point (`point`) | Plot stations, events, or other point locations with optional pulse animation. |
| Layer | Line (`line`) | Draw roads, rivers, and elevated paths, with optional end colors, outer glow, and height transitions. |
| Layer | Arc (`arc`) | Connect locations along great-circle paths, with optional arc height in Mercator and Globe. |
| Layer | Polygon (`polygon`) | Fill boundaries or extrude building footprints from `Z=0` to `elevation` (meters). |
| Layer | S2 cells (`s2`) | Style and pick cells from precomputed S2 Cell IDs in Mercator or Globe. |
| Layer | Icon (`icon`) | Mark locations with a single icon image or an icon atlas. |
| Layer | Text (`text`) | Label locations with names, values, or other attributes, with optional point label backgrounds. |
| Layer | Mask (`mask`) | Clip target layers to the inside or outside of a polygon. |
| Layer | Heatmap (`heatmap`) | Reveal hotspots by coloring point density or weighted density. |
| Layer | Grid (`grid`) | Aggregate point counts or weights in square cells. |
| Layer | Hexagon (`hexagon`) | Aggregate point counts or weights in hexagonal cells. |
| Layer | Cluster (`cluster`) | Group nearby points into clusters that change with zoom. |
| Layer | Bitmap (`bitmap`) | Overlay a single georeferenced image. |
| Layer | Raster tile (`raster-tile`) | Overlay XYZ imagery or other raster tiles. |
| Layer | Vector tile (`mvt`) | Style and pick features from Mapbox Vector Tiles. |
| Layer | COG (`cog`) | Display imagery directly from a Cloud Optimized GeoTIFF. |
| Layer | Column (`column`) | Compare values with square columns or cylinders. Set `elevation` and `radius` in meters, with optional height transitions. |
| Layer | Terrain (`terrain`) | Build a surface from elevation data and optionally drape imagery over it. |
| Layer | Terrain tiles (`terrain-tile`) | Load elevation tiles as the camera moves in the built-in Globe and Web Mercator views, with optional satellite imagery draped over the surface. |
| Layer | Model (`model`) | Place 3D models at geographic locations. |
| Layer | Point cloud (`point-cloud`) | Display LiDAR scans and other 3D point clouds. |
| Layer | Trips (`trips`) | Replay timestamped vehicle or flight paths. |
| Layer | Wind (`wind`) | Animate particles to show wind speed and direction from gridded samples. |
| Data source | GeoJSON | Supply point, line, or polygon features as a `FeatureCollection`, URL, or UTF-8 `Uint8Array`. |
| Data source | L7 `DataTable` (GeoArrow) | Use `tableFromGeoJSON` to convert GeoJSON to an Arrow-backed table and share it across layers. |
| Data source | PNG, JPEG, and other images | Supply an image URL with geographic bounds or corner coordinates for `bitmap`, or use an image as a `terrain` texture. |
| Data source | XYZ raster tiles | Supply a tile URL template with `{z}`, `{x}`, and `{y}` for `raster-tile`. |
| Data source | MVT vector tiles (PBF) | Supply a tile URL template as `data.tiles`. Pass the same `data` object to multiple layers to share loaded tiles. Use `sourceLayer` to select layers within a tile. |
| Data source | COG imagery (WGS84) | Supply a Cloud Optimized GeoTIFF URL or decoded RGBA pixels for `cog`. |
| Data source | DEM COG (WGS84) and elevation grids | Supply a DEM COG URL or a regular elevation grid for `terrain`. |
| Data source | Terrarium elevation tiles (PNG) | Supply an XYZ URL template to `terrain-tile` as `data`. Optionally supply an imagery template on the same XYZ grid as `image`. |
| Data source | glTF, GLB, and in-memory meshes | Supply a model URL or mesh data and a geographic anchor for `model`. |
| Data source | PLY, LAS, LAZ, and in-memory point clouds | Supply a point cloud URL or point coordinates with optional colors, and a geographic anchor for `point-cloud`. |

## 🌍 Examples

<table width="100%">
  <tr>
    <td align="center" width="33%"><a href="https://l7.antv.vision/examples/hexbin-earthquakes/"><img src="./site/public/examples/hexbin-earthquakes.webp" alt="Hexagonal cells in Alaska colored by earthquake count" /><br /><strong>Earthquake hexbins</strong></a></td>
    <td align="center" width="33%"><a href="https://l7.antv.vision/examples/wind-pacific/"><img src="./site/public/examples/wind-pacific.webp" alt="Particles showing wind speed and direction over the North Pacific" /><br /><strong>North Pacific wind</strong></a></td>
    <td align="center" width="33%"><a href="https://l7.antv.vision/examples/terrain-relief-texture/"><img src="./site/public/examples/terrain-relief-texture.webp" alt="Shaded relief showing mountain ridges in the Alps" /><br /><strong>Terrain in the Alps</strong></a></td>
  </tr>
</table>

<div align="center">

[Browse all live examples](https://l7.antv.vision/examples/) · [Migrate from L7 2.x](https://l7.antv.vision/documentation/migration/)

</div>

## 🧩 Who uses L7?

- [PrettyMaps](https://prettymaps.hust.cc/) — An online map-making tool.
- [Imperial China Atlas](https://l7.antv.vision/maps/jiangshan/) — An interactive atlas of historical territories, from the Warring States to the Republic of China era.
- [Dongpo Journey Atlas](https://l7.antv.vision/maps/sushi/) — An interactive map of Su Shi's life and travels, with original texts of selected works.
- [Ant Design Charts](https://github.com/ant-design/ant-design-charts) — A React chart library that uses L7 for maps.
- [DataEase](https://github.com/dataease/dataease) — An open-source BI tool for data analysis and dashboard creation.
- [L7 PowerGrid](https://william-xue.github.io/L7-PowerGrid/) — An interactive map of 10,000 simulated power grid sites and their connections in Guangdong.
- [3D Moon Map](https://moon.hust.cc/) — An interactive 3D moon map built with the L7 3.0 globe, rendering NASA imagery and LOLA elevation data with Apollo and Luna landing sites.

## ⚖️ License

[MIT](https://github.com/antvis/L7/blob/master/LICENSE.md)
