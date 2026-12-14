# L7 v3 对照 v2 demo 的能力盘点

基线为仓库 `master` 的 v2 `2.30.0-beta.1`（`3ae08de`）和 `v3` 的 `3.0.0-alpha.1`（`24591f9`）。范围包括 v2 官网 `site/examples/**/demo/` 的 200 个示例源码和开发站 `examples/demos/` 注册的 103 个示例源码。计数按文件，同文件可能导出多个场景。`delete/` 下的下线示例、目录入口、数据文件和 WebGPU 开发模板不计入。比对以迁移后能否得到同样的核心画面与交互为准，允许改用 v3 API、组合图层和加工输入数据。

按核心效果统计，38 个已有对应能力，176 个有部分覆盖，89 个仍待补主要能力。下表顺序按能力跨示例的复用程度和对迁移的影响排列。

## 优先补齐的能力

| 顺序 | 能力缺口 | 复现条件与代表 demo |
| --- | --- | --- |
| 1 | **拾取状态、地图级事件与框选** | 已有手动 `pick`、图层 `onHover` 和 `onClick`。重点补 hover/选中样式、跨瓦片要素状态、空白点击、指针位置、相机变化通知和框选。以 `tutorial/layer/layer_highlight`、`layer_boxselect`、`component/control/syncScene`、`tile/vector/worldmap` 验收。跟随指针的 Popup 另需连续位置更新，`onHover` 只在命中目标变化时触发。`refactor/all-events` 用于查找交互场景，事件名称与类型按 [v3 实现方案](./v3-implementation-plan.md) 执行。见 [Map 事件与拾取](../src/map.ts)。 |
| 2 | **线渲染和路径动画** | 先做线连接、虚线、模糊、沿程渐变及顶点高度，再做 `arc3d`、墙、带箭头/边框/端点的流向线、纹理重复及循环路径动画。`arc` 已支持大圆，`trips` 已支持按时间裁切轨迹，可为部分循环流光提供应用层替代。以 `road_dark_dash`、`height`、`trip_arc_dark_linear`、`hangzhou_wall`、`flow`、`plane_animate2` 验收。见 [Line](../src/layer/line/line-layer.ts)、[Arc](../src/layer/arc/arc-layer.ts)、[Trips](../src/layer/trips/trips-layer.ts)。 |
| 3 | **点符号、文字和立体聚合** | 补多形状散点、描边与柔边、additive 混合、脉冲/雷达、逐要素图标旋转与锚点、文字与图标偏移/避让。补圆柱、多边柱、圆格与挤出蜂窝、3D 热力面。基础圆点、方柱、二维聚合、SDF 文本和图标图集已有 v3 对应能力。以 `scatter_style_map`、`radarpoint`、`allowOverlap`、`monsoon`、`heatmap3d`、`hexagon/light` 验收。见 [Point](../src/layer/point/point-layer.ts)、[混合参数](../src/layer/utils/blend.ts)、[Icon](../src/layer/icon/icon-layer.ts)、[Text](../src/layer/text/text-layer.ts)、[Column](../src/layer/column/column-layer.ts)、[Cell](../src/layer/cell-layer.ts)。 |
| 4 | **瓦片源扩展、栅格着色与组合遮罩** | 为 v3 XYZ 图片和 MVT 增加自定义请求/解码、PMTiles、按视口加载的数值瓦片、BBOX 请求和 WMTS 矩阵映射，以及矢量瓦片文本和切片调试。`cog` 已能加载单幅 GeoTIFF/COG、选波段、做归一化差值和查像元，结果目前映射为灰度；需要色带/阈值、RGB 波段重排拉伸、多个文件波段合成和 DEM 样式。单个静态矢量遮罩已支持 inside/outside，一个目标渲染时仅取第一个匹配遮罩，需合并多个遮罩以及支持瓦片遮罩源。以 `tile/raster/lerc`、`tile/vector/text`、`pmtiles`、`rgb/multfile`、`mask/basic/multi_mask_and` 和 `rastertile_raster` 验收。见 [RasterTile](../src/layer/raster-tile/raster-tile-layer.ts)、[MVT](../src/layer/mvt/mvt-layer.ts)、[栅格运算](../src/layer/utils/raster.ts)、[遮罩渲染](../src/map.ts)。 |
| 5 | **DOM Marker、卷帘与可复用地图组件** | 补带拖拽/事件和聚合的 Marker，一个 `Popup` 实例可由应用层绑定拾取，但图层关联、跟随鼠标和触发切换需实现。通用控件可封装导出、全屏、定位、Logo、图层开关和底图样式。同步双地图依赖公共相机事件，卷帘还需要按屏幕裁剪指定图层。以 `clustermarker`、`layerpopup`、`syncScene`、`swipe` 验收。见 [组件入口](../src/component/index.ts)、[Map 组件与导出](../src/map.ts)。 |
| 6 | **面材质、地形与扩展渲染** | 基本挤出与静态贴图地形已有对应实现。补基底/抬升、渐变透明度、顶部/侧面贴图、建筑扫描、水面、粒子与地球氛围材质。Canvas/Three、自定义 shader 和 FBX 用例依赖扩展接口或外部引擎；v3 `model` 支持 glTF 动画，可承接只需模型展示的子集。地图绘制、L7Plot 组合层和 WebGPU compute 样例分别依赖插件适配、业务组合能力和渲染后端。以 `floatmap`、`build_sweep`、`water`、`space_click`、`draw_polygon`、`boids` 验收。见 [Polygon](../src/layer/polygon/polygon-layer.ts)、[Terrain](../src/layer/terrain/terrain-layer.ts)、[Model](../src/layer/model/model-layer.ts)、[渲染器](../src/engine/renderer.ts)。 |

最适合先迁移作验收的一批是 `layer_highlight`、`road_dark_dash`、`trip_arc_dark_linear`、`allowOverlap`、`hexagon/light`、`raster/ndi/ndvi` 和 `multi_mask_and`。它们分别覆盖要素状态、基础线样式、立体动效入口、符号布局、立体聚合、数值瓦片及复合裁剪。底图密钥、远程数据和坐标系也应以原 demo 的输入条件验收，特别是高德 GCJ‑02 瓦片和 WGS84 数据混合叠加。

## v2 官网示例逐项对照

每行首列是 `site/examples/` 下的路径，案例名对应其 `demo/` 内去掉扩展名的文件。**有对应能力**指核心效果有现成 v3 API 或已知数据转换路径，**部分覆盖**指有渲染基础或应用层替代，但原效果和交互仍有缺项，**待补**指示例的主要能力缺失。矩阵是源码级判断，浏览器验证范围见末节。

| 路径 | 有对应能力 | 部分覆盖 | 待补 |
| --- | --- | --- | --- |
| `amap-plugin/bus` | `satellite`、`xyztile` 可由高德 SDK 实例配置 | `busstop` 站点能画，线路纹理动画和文字偏移缺失 | |
| `choropleth/administrative` | | `hangzhou-city`、`xihu-district`、`zhejiang-province-district`、`zhejiang-province` 可组合 GeoJSON 面、边界和标注；行政区数据加载、标注规则和关联交互须接回应用 | |
| `component/control` | `scale`、`zoom` | `exportimage`、`fullscreen`、`geolocate`、`layerswitch`、`layerswitch1`、`logo`、`maptheme`、`mouselocation` 可用通用控件、浏览器/底图接口和 Map 方法拼装，需实现各自的控件行为 | `swipe` 图层卷帘、`syncScene` 双向相机同步 |
| `component/marker` | | | `clustermarker`、`defaultmarker`、`marker`、`markerlayer`，GPU 点聚合无法承接 DOM 标记生命周期 |
| `component/popup` | `popup` | `customContent`、`layerpopup`、`popup2` 可用 `HTMLElement` 内容和拾取回调，需接入图表生命周期/跟随和按键触发 | |
| `composite-layers/l7plot` | | `icon-layer`、`image-layer` 可用图集、网页字体或多个图层，仍需原组合层的偏移与避让 | `flow-layer` 流向几何及组合事件 |
| `draw/basic`、`draw/control` | | | `draw_circle`、`draw_line`、`draw_point`、`draw_polygon`、`draw_rect`、`amap`，需 L7 Draw 的 v3 集成或同等绘制编辑能力 |
| `earth/arc3d` | | `flyline` 有地球和大圆线，缺带高度动态飞线及 `atomSphere`/`bloomSphere` 材质 | |
| `engine/three` | | `amap_ant` 的 glTF 模型动画可由 `model` 承接 | `basic_geometry`、`space_click` 涉及 Three 对象、自定义几何/FBX 和模型拾取 |
| `gallery/animate` | | `3d_base_map`、`animate_path_texture`、`grid`、`turin` 缺 3D 线、线纹理/走线动画或配套材质 | `build_sweep` 建筑扫描 |
| `gallery/basic` | `bus_dark` 常规路径 | `arc-circle` 缺原平面弧线和 additive 混合，`normal` 缺散点 additive 混合；`column_dark` 缺柱形和动画；`light` 缺立体蜂窝；`province_map` 缺符号及标注布局 | `swipe` |
| `gallery/story` | | `gaza`、`yidaiyilu`、`yidaiyilu2` 可组合面/线/图标，需补布局、虚线或图层弹窗和拾取状态 | |
| `geometry/geometry` | | `plane`、`terrain` 可用 Bitmap 或 Terrain 组合，需原网格参数、贴图高度裁剪和随缩放变化 | `rain`、`snow` 精灵粒子 |
| `heatmap/grid` | `china`、`world` 基本方格 | `grid_world`、`heatmap3` 缺圆形单元 | |
| `heatmap/heatmap` | | `heatmap`、`heatmap_purple` 的二维热力已有，需验证原色阶及透明度参数 | `heatmap3d` 热力表面 |
| `heatmap/hexagon` | `world` 基本蜂窝 | `china`、`hexagon`、`light` 可用二维蜂窝，需立体高度和柱材质 | |
| `line/animate` | | `animate_line`、`line_animate` 有线/大圆线及 Trips 基础 | `plane_animate2`、`trip_animate` 需重复纹理、飞机图案或 3D 飞线 |
| `line/arc` | `arc_circle` 大圆线 | | `trip_arc`、`trip_arc_dark`、`trip_arc_dark_linear` 需 3D 弧，后者还需沿程渐变 |
| `line/flow` | | | `flow` 需带端点和可变宽度的流向线 |
| `line/isoline` | | `ele`、`ele_dark`、`height` 缺顶点高度，`isoline` 可离线计算 quantile 阈值再映射样式 | |
| `line/path` | `bus_dark`、`bus_light`、`road_dark`、`shanghai_bus` 基础线 | `line_blur`、`road_dark_dash` 缺柔边、虚线 | |
| `line/wall` | | | `bus_wall`、`hangzhou_wall` 地图路径墙与纵向渐变 |
| `map/map` | | `amapInstance`、`gaodemap`、`mapbox`、`maplibre`、`tencentmap`、`tmapInstance`、`tianditu` 均有底图接入路径；整套画面还需用图集复现多形状示例点，天地图通过 MapLibre 样式衔接 | |
| `mask/basic` | | `heatmap`、`raster`、`raster_point`、`vector_polygon` 的静态矢量裁剪有基础，需保留原数值着色或涉及的瓦片数据；`raster_polygon`、`raster_vector` 尚需原数值/自定义瓦片链路 | `multi_mask_and`、`multi_mask_or`、`multi_mask_or_not` 和 `rastertile_raster`，需多遮罩运算或瓦片遮罩 |
| `point/bubble` | | `color` 缺多形状；`point`、`world` 缺拾取样式与取消选中；`scatter` 还缺散点动画 | |
| `point/chart` | | | `bar`、`chart` 需地图锚定的 DOM 图表；`custom`、`custom2` 需 Canvas 绘制层 |
| `point/cluster` | | `cluster`、`cluster2` 有聚合能力，需匹配原渐变/高亮及共用聚合结果的标签 | |
| `point/column` | | `clumn_shape`、`column_dark`、`column_light`、`column_linear` 可用方柱打底，缺柱体形状、材质渐变及动画 | |
| `point/dot`、`point/simple` | `normal2` 基础圆点 | `normal` 缺 additive 混合；`simple` 的点渲染有对应，缺描边和高亮样式 | |
| `point/image` | `locate`、`weather` 可用单图/图集 | `allowOverlap`、`image`、`monsoon` 缺避让、偏移或逐要素旋转与线样式 | |
| `point/scatter` | | `blur`、`scatter`、`scatter_style_map` 缺柔边/描边和 active 样式 | `animatepoint`、`radarpoint` 缺脉冲及雷达特效 |
| `point/text` | | `iconfont`、`iconfonts`、`point_text`、`polygon_text`、`simplecoordinate`、`style_map`、`temperture` 有 SDF 文字/图标基础，仍需字形加载、锚点偏移、避让或面内锚点与组合样式 | |
| `polygon/3d`、`polygon/extrusion` | `polygon/3d` 的 `polygon` 核心建筑挤出 | `floatmap`、`polygon_stylemap`、`polygon/extrusion` 的 `polygon` 缺路径墙、抬升、基底高度或逐要素交互样式 | |
| `polygon/fill` | | `china_city`、`china_county`、`china_fill`、`fill`、`usa` 面填充有对应，需虚线边界、active 或自动弹窗；`linear_in`、`linear_out` 缺边缘透明度渐变 | `ocean`、`water` 材质和动画 |
| `raster/data` | | `aqi`、`dem`、`dem_quantize`、`light`、`light_default`、`temp` 可输入单幅波段数值，原色带和分级需预渲染或扩展 | |
| `raster/image` | `radar` 的静态图像配准 | `image`、`image-coord` 的四角贴图有对应，叠加原高德瓦片需核对坐标对齐 | |
| `raster/ndi`、`raster/rgb` | | `ndbi`、`ndvi`、`ndwi` 有归一化差值运算，缺原服务的动态瓦片与色带；`432`、`543`、`rgb` 可离线重排成 RGBA，`multfile` 还需对齐多个文件 | |
| `tile/basemap` | `normal`、`raster`、`dem` 中可直接当图片加载的 XYZ | `amap-normal`、`amap-satellite`、`amap-satelliteMask`、`mask` 要核对坐标/遮罩；`wmts` 在矩阵与 XYZ 兼容时能改 URL，需处理原矩阵布局 | `debug`、`terrain`、`wms`，分别需瓦片调试、视口内 Terrain RGB 着色和按瓦片生成 BBOX（该样例请求 ArcGIS MapServer export） |
| `tile/raster` | | | `lerc`、`terrain`、`tiff`，需滚动解码数值瓦片与动态色带 |
| `tile/vector` | | `farmland`、`point`、`polygon`、`simple-line`、`worldmap` 有 MVT 点线面，需匹配多形状、选中或自定义请求；`chinadistrictmap`、`chinamap` 需原瓦片载入方式和调试/标注能力 | `debug`、`geojson-vt`、`pmtiles`、`text`，分别需瓦片调试、客户端切片、归档瓦片及瓦片内标注 |
| `tutorial/control`、`tutorial/layer`、`tutorial/marker` | | `control/amap` 需封装图层切换；`layer_highlight` 可拾取，需选中样式 | `layer_boxselect`、`marker/amap` |

## v2 开发站示例逐项对照

案例名对应 `examples/demos/<目录>/` 下去掉扩展名的文件。

| 目录 | 有对应能力 | 部分覆盖 | 待补 |
| --- | --- | --- | --- |
| `basemap` | | `multi-basemap` 的底图接入和散点可迁移，仍缺描边和拾取样式；`amap-data`、`wgs84-data` 可绘制，需核对 v2 Source 的坐标转换与原底图输入 | |
| `bugfix` | `remove-muti-layer` 批量循环删除 | `data-shake` 可在 v3 检查缩放稳定性，原点图层还有描边；`muti-polygon`、`set-color`、`set-data`、`set-size`、`simple-map`、`text-offsets`、`tile-update` 有相应的更新、平面坐标或瓦片基础，完整场景依赖 active、虚线、相机事件、文字偏移或原瓦片选项 | `issue-1578-coordinate-precision` 的绘制联动、`legend-event` 的图例事件、`tile-text`、`touch-event` |
| `canvas` | | | `event`、`layer` 需自定义 Canvas 绘制及生命周期事件 |
| `components` | `popup`、`zoom` | `layer-popup` 可绑定拾取 | `marker-cluster-verify`、`marker-cluster`、`marker`、`swipe` |
| `extend` | `export-image` 核心 PNG 导出 | | `three-animation`、`three-buildings`、`three-earthquake`、`three-geometry`、`three-particles`、`three-shader` 需接入 Three 自定义场景 |
| `gallery` | | `fujian` 的面、边界、图标和文字可组合，缺布局细节；`vari-flight` 有轨迹骨架，缺飞机纹理及动画 | |
| `geometry` | | `plane`、`terrain` 有 Bitmap/Terrain 基础 | `rain`、`snow` |
| `heatmap` | `grid` | `hexagon` 基础蜂窝有对应，需 active 样式；`normal` 需比对原色阶与透明度 | `normal-3d` |
| `line` | `normal`、`simple` | `arc` 缺 v2 弧形与线型；`dash` 缺虚线/固定高度；`greatcircle` 缺原循环动效 | `arc-3d`、`flow`、`wall` |
| `mask` | | `single` 有裁剪，缺拾取样式；`raster-tile` 有静态矢量遮罩，数值瓦片仍需补齐 | `multi` 多遮罩 |
| `point` | `billboard`、`dot` 基础点；`image` 可用图集 | `anchor`、`column`、`fill-image`、`fill`、`iconfont`、`image-text-anchor`、`text` 需补布局、形状和拾取状态 | `radar` |
| `polygon` | `extrude-city` 基本建筑挤出 | `extrude`、`extrusion`、`fill-linear`、`fill`、`fill_china`、`fill_indoor` 有面或挤出基础，需补拾取状态、基底高度、虚线、渐变或图层弹窗 | `ocean`、`texture`、`water` |
| `raster` | `image`、`imageBox` 地理配准 | `dem`、`ndvi`、`tiff` 有单幅数值影像，需匹配色带；`multiband` 需通道合成和拉伸 | |
| `refactor` | `display` 图层显隐和顺序 | `animation` 可用 Trips 或应用状态驱动部分效果；`all-events`、`events`、`interaction`、`resize` 已有基础拾取与自动 resize，需按交互场景补地图级订阅和输入行为 | `draw-circle`、`draw-line`、`draw-point`、`draw-polygon`、`draw-rect` |
| `tile` | `raster-tile` 的标准图片瓦片 | `vector-city`、`vector-line`、`vector-usa` 有 MVT 点线面但需按原数据接入 PMTiles；`vector-perf` 可跑 MVT，缺调试层及同数据量性能核验 | `pmtile_raster`、`pmtile_vector`、`terrain-rgb` |
| `webgpu` | `idw` 源码实际只在 CPU 构建 KDBush 索引，未绘图 | `perf` 可在 WebGL2 上测点层，需同数据量核验 | `boids`、`compute-texture` 需 WebGPU compute |

## 验证边界

- v3 已有示例可作为迁移起点。地图/控件示例包括 `maplibre-basic`、`amap-basic`、`map-export-png`、`control-zoom`、`pick-airport-click`、`popup-dom-content`。数据示例包括 `mvt-city-picking`、`mvt-source-layers`、`raster-tile-overzoom`、`raster-ndvi`、`mask-exclude-lakes`。渲染示例包括 `arc-pacific`、`trips-taxi-replay`、`hexbin-earthquakes`、`polygon-extruded-buildings`、`model-animated-ant`。见 [v3 示例源码](../site/demos)。
- 源码逐项核对覆盖两套目录的 303 个示例文件。`npm test -- test/unit test/issue` 通过 47 个测试文件、198 个断言用例。现有视觉回归套件以本机 Chrome headless + SwiftShader 运行，31 个用例通过，其中 18 个和 v3 仓库截图基线比较，其余覆盖组件、相机和画布。见 [视觉回归测试](../test/visual/examples.test.ts)。
- 浏览器打开 13 个 v3 官网示例并等到示例自报就绪，包含圆点、线、大圆、面挤出、热力、蜂窝、遮罩、影像 NDVI、MVT、Trips、模型、Popup 和 Zoom。缩放按钮可点击，另在 `map-export-png` 抽查中触发 `european-airports.png` 下载。MVT 和模型官网样例的就绪状态仅作为加载证据，模型渲染另由测试夹具验证。
- 当前依赖解析到 `@luma.gl/engine` 10.0.3，`tsc --noEmit` 在 `model-scene.ts` 报 `Material` 类型未导出，类型检查结果单独保留。见 [模型场景实现](../src/layer/utils/model-scene.ts)。
- v2 示例所依赖的在线瓦片、密钥和原始数据逐项运行、同屏像素对比以及性能基准属于后续迁移验收。矩阵记录各示例的能力判断和需要补齐的条件；开发站 `data-shake`、`vector-perf`、`webgpu/perf` 的原问题及性能指标仍需用相同数据验证。
