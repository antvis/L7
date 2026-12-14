# L7 v3 通用能力实现方案

以 [303 个 v2 demo 的盘点](./v3-demo-parity.md)为需求依据。先在 v3 中复现常见的交互、地图样式和数据接入，再补有明确复用场景的展示能力。核心采用现有 `Map`、配置式图层、可序列化配置和可选 loader。交付以代表 demo 的行为和画面验收，同类 demo 共用实现。

## 设计约定

| 边界 | 实现方式 |
| --- | --- |
| 声明式配置 | 沿用 `map.addLayer({ id, type, … })`、`updateLayer`、`setData`。图层能力优先加到现有 options，数据驱动样式复用 `AccessorValue` 和 `ChannelSpec`。能保存的配置同步覆盖 `LayerSpec` 和 JSON 恢复。见 [图层配置和工厂](../src/layer/factory.ts)、[可序列化图层](../site/content/docs/zh/advanced-layer-spec.md)。 |
| 运行时状态 | 拾取结果、选中状态、相机监听、时间播放、DOM 内容和函数留在运行时。状态或时间变化只更新受影响的渲染数据并请求重绘。结构和数据变化沿用 `LayerManager` 的构建事务。见 [Map](../src/map.ts)、[图层生命周期](../src/runtime/layer-manager.ts)。 |
| 数据源与渲染 | 瓦片加载与取消沿用 `TileSource`，格式解码输出图层可消费的数据。复用现有几何、影像和样式实现。新增有独立依赖的归档或数值解码沿用可选 loader 子路径。见 [瓦片加载](../src/source/tile-source.ts)、[loader 注册](../src/loader/registry.ts)。 |
| 底图和组件 | 相机变化通过 `CameraProvider` 接到 `Map`。控件优先用现有 `control` 自定义按钮，DOM 锚定需求沿用组件生命周期。组合场景由应用编排多个图层和组件。见 [相机协议](../src/basemap/camera-provider.ts)、[组件配置](../src/component/index.ts)。 |
| 扩展 | 自定义 GPU 图层使用 `Layer` 的 `build`、`draw`、`pick`、`destroy` 和 `invalidate`，通过 `Map.addLayer(instance)` 接入。纯产品样式可写成示例或应用配方，通用第三方引擎接入有实际需求后再设计适配。见 [自定义图层接口](../src/layer/layer.ts)。 |

v3 已有 `map.pick(pixel)`、图层 `onClick` 和 `onHover`。点击命中时触发图层回调，悬停只在命中目标变化时通知，离开时返回 `null`。交互迁移验收关注用户能否完成原操作，图层拾取沿用 deck.gl 风格的回调，地图级事件采用常用地图和 Web 事件语义。见 [当前拾取文档](../site/content/docs/zh/advanced-picking.md)、[deck.gl 拾取](https://deck.gl/docs/developer-guide/interactivity)、[MapLibre 地图事件](https://maplibre.org/maplibre-gl-js/docs/API/type-aliases/MapEventType/)和 [W3C Pointer Events](https://www.w3.org/TR/pointerevents3/)。

## 实施顺序与验收

表中编号可直接拆成 PR。P0 做通用基础。P1 在对应基础稳定后补数据格式、组合能力和常用 3D 效果。P2 保留为应用配方、独立适配或有明确需求后的增强。

| PR | 交付内容 | 依赖 | 验收 |
| --- | --- | --- | --- |
| **0 · 基线** | 独立处理 `model-scene.ts` 的 `Material` 类型错误，保留当前模型着色与动画行为。用仓库内的确定性小数据建立后续代表 demo 的验收入口。 | 无 | `tsc --noEmit`、现有单测、视觉回归与构建通过。模型截图和动画用例保持通过。 |
| **P0-1 · 要素状态** | 复用已有拾取。先为普通点、线、面增加稳定要素 ID、拾取结果中的 ID、hover/selected 两种颜色覆盖和显式清除选中。hover 由 `Map` 的拾取生命周期驱动，点击后的选中策略由应用决定。首次实现用少量缓冲更新或覆盖绘制。 | PR 0 | `tutorial/layer/layer_highlight` 和 `point/bubble/point` 可迁移。移出恢复颜色，应用可显式清选，重排数据后相同 ID 的状态仍指向原要素。状态切换不重新请求或构建全层。 |
| **P0-2 · 地图级事件** | 使用类型化的 `map.on(type, handler)` / `map.off(type, handler)`。首批只开放 `click`、`pointermove`、`move`。`click` 包括空白点击，`pointermove` 提供同一目标内持续变化的指针位置，`move` 提供相机同步。图层拾取继续通过已有回调。 | PR 0，可与 P0-1 并行 | 以 `component/popup/layerpopup` 和 `component/control/syncScene` 验收。Popup 可跟随指针，点击空白可关闭 Popup 和清除选中。双地图同步覆盖独立视图及一个外置底图，避免双向回写循环，取消订阅或销毁后停止通知。 |
| **P0-3 · 基础矢量样式** | `line`/`arc` 先共享连续的屏幕像素虚线及线连接。`point` 先加描边，`icon`/`text` 先加像素偏移、锚点，`icon` 加逐要素旋转。常量和字段映射沿用现有约定。图标优先继续用图集，形状预设满足多个用例再内置。 | PR 0 | `line/path/road_dark_dash`、`point/scatter/scatter_style_map`、`point/text/point_text`。虚线跨折点连续，空隙和拾取一致，DPR 1/2 下线宽、描边与标注偏移一致。默认配置的旧图层截图保持通过。 |
| **P0-4 · 瓦片输入与栅格样式** | 在现有 XYZ/MVT 输入上补可取消的瓦片请求入口，优先保留浏览器原生图片加载路径。独立补单幅 `cog` 的连续色带、离散阈值和 NoData 透明规则。数值运算与颜色映射分开，保留默认灰度和数值拾取。 | PR 0，两项可独立合入 | 用本地 XYZ/MVT 小瓦片验证 `{z}/{x}/{y}`、快速缩放取消和重试。先用单幅数据复现 `raster/data/dem_quantize` 和 `raster/ndi/ndvi` 的色带与像元值。 |
| **P1-1 · 矢量瓦片与标注** | 先让 MVT 透传稳定源要素 ID，再接 P0 的状态层。文字和图标共用屏幕空间碰撞计算，提供优先级及 `allowOverlap`。矢量瓦片文字复用同一布局。PMTiles 在瓦片输入稳定后作为可选 loader，分别验证矢量归档和图片归档。 | P0-1、P0-3、P0-4 | `tile/vector/worldmap`、`tile/vector/text`、`point/image/allowOverlap`、`tile/vector/pmtiles`。同一要素跨瓦片和缩放保持选中，同一要素的重复标签去重，高优先级标签保留。 |
| **P1-2 · 数值瓦片与遮罩** | 先接入 GeoTIFF 数值瓦片，复用单幅栅格的着色、NoData 和像元查询。再加入同文件 RGB 选波段与拉伸。静态遮罩先支持并、交、差，绘制与拾取共用同一组合，保留当前单遮罩配置。 | P0-4 | `tile/raster/tiff`、`raster/rgb/432`、`mask/basic/multi_mask_and`、`multi_mask_or_not`。缩放出入瓦片时正确加载与回收，色带换档不重复下载，同一边界上的画面和拾取一致。 |
| **P1-3 · 地图常用交互** | 基于区域查询实现矩形框选，绘制矩形和选中策略由应用或绘制插件提供。组件先做单个 DOM Marker 的定位、更新和移除。全屏、定位、图层开关等由现有控件给出组合示例。底图相机和原生输入事件有明确场景再追加回调。 | P0-1、P0-2 | `tutorial/layer/layer_boxselect`、`component/marker/defaultmarker`、`component/control/layerswitch`。框选尊重图层可见范围和遮罩。Marker 跟随相机，卸载后释放 DOM 和监听。 |
| **P1-4 · 通用 3D** | 先在线几何的 GeoJSON → Arrow → 投影链路保留可选顶点高程，二维坐标默认海拔为零。扩展 `arc` 的抬升和首尾颜色。多边形增加基底高度。`column` 扩展圆柱，网格和蜂窝复用立体几何。路径回放继续用 `trips` 承载。 | P0-3 | `line/isoline/height`、`line/arc/trip_arc_dark_linear`、`polygon/extrusion/polygon`、`heatmap/hexagon/light`。坡度、米制高度和顶底关系可核验。已有 2D 线与方柱仍按原配置显示。 |

### 首批 API 决策

- **要素 ID 和状态**。第一版建议用显式 `featureIdField` 读取业务属性，并给 `PickInfo` 增加可选 `featureId`。保留 `featureIndex` 给现有调用者。建议增加 `map.setFeatureState(layerId, featureId, { selected })`，颜色覆盖先限于相应图层已有的颜色通道，优先级为 selected、hover、基础颜色。普通图层按图层 ID 和要素 ID 区分状态，替换配置或重排数据时保留仍存在的 ID，删除图层时清理。MVT 下一阶段用 source layer 和稳定源 ID 确定键。跨瓦片 ID 由数据源保证，瓦片数组索引仍只用于当前帧定位。
- **地图事件**。`click`、`pointermove` 沿用 Web 事件名，负载提供容器内 CSS 像素、可用时的地图坐标及原始事件。`click` 额外提供 `PickInfo | null`，复用图层点击的同一次拾取。`move` 沿用地图 SDK 的命名，负载为统一的 `CameraState`，由底图提供者的变更通知驱动，覆盖手势和程序化相机更新。现有 `PickInfo.x/y` 和 `map.pick` 保持物理像素。指针移动可直接用于 Popup 跟随，图层 `onHover` 继续表示要素进入和离开。右键菜单、专用手势与 `moveend` 等按业务需要另排，`all-events` 仅用于检索使用场景。
- **瓦片加载和样式分离**。沿用 `data: string` 的 XYZ/MVT 写法。运行时瓦片入口接收 `{ z, x, y }` 和 `AbortSignal`，栅格图片与 MVT 二进制各用明确的返回类型。可序列化的 URL 和具名数据源描述进入 `LayerSpec`，请求函数保留在 `LayerConfig`。再接数值瓦片时复用同一请求取消和缓存机制，加载输出波段，栅格样式消费解码后的波段和有效值掩码。

### P2 与场景配方

| 能力 | 放置方式与升级条件 |
| --- | --- |
| 水面/海洋、雨雪、建筑扫描、雷达、地球发光、飞机纹理动画 | 首选 v3 多图层组合或自定义 `Layer`。用现有 `scene-typhoon-yagi-replay` 的 Point + Trips 复现轨迹和脉冲一类场景。只有明确复用需求时才抽出公共材质或动画参数。 |
| FlowLayer、行政区 Choropleth、图表 Marker、LayerPopup | 先复用点线面、文字、Popup 和 DOM Marker 出配方。业务数据加载、专题图事件和图表生命周期由组合层负责。通用的线宽、箭头与路径裁剪有多场景需求后再评估。 |
| L7 Draw、Three、Canvas、FBX、WebGPU compute | 绘制编辑与引擎集成按独立插件或适配处理。Three/Canvas 有调用方之后再验证 `Layer` 扩展需要的最小接口。FBX 和 WebGPU compute 按独立需求排期。 |
| LERC、跨文件波段对齐、WMS/WMTS 特殊矩阵、瓦片遮罩 | 建在 P1 数值瓦片/遮罩之上。格式解码或服务寻址优先用可选 loader 或应用层适配。用真实数据验证坐标、分辨率和 NoData 后决定是否内置。 |
| 卷帘、DOM Marker 聚合、3D 热力面、线墙与复杂材质 | 卷帘和 Marker 聚合等分别等裁剪、Marker 的基础接口稳定后评估。3D 热力面、线墙按实际需求复用高程和立体几何。 |

## 合入检查

1. 每个 PR 至少落一个可浏览的 v3 代表 demo 或在现有 demo 上补齐效果，并回填盘点对应行。关键复现使用仓库内的数据夹具，真实服务用例独立核对。
2. 新的声明式字段验证 JSON 往返、默认配置渲染及 `updateLayer` 行为。新交互测试覆盖移出、空白、显隐、更新、销毁和适用的 DPR。瓦片类变更加请求取消、过期响应和资源清理验证。
3. 在已有单测、视觉回归和构建上跑增量验证。按 `package.json` 的包体积门槛检查主包，带额外依赖的格式检查按需加载。维护中英文 API 和迁移说明。见 [CI 构建](../.github/workflows/build.yml)、[包配置](../package.json)。

首个功能 PR 从 `layer_highlight` 入手。用本地多边形验证稳定 ID、悬停及点击选中与恢复，同时保留现有图层更新和拾取接口。这个用例通过后，把同一套状态接到点和线，再接到 MVT。
