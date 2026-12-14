# 内置视图与底图

`Map` 的 `map` 选项决定坐标怎样投影、地图怎样移动，以及图层后面是否有底图。

## 选择视图

| `map` 输入 | 适合用来做什么 | 坐标 |
| --- | --- | --- |
| `{ type: 'none' }`，也可省略 `map` | 查看经纬度数据，或只渲染自己的图层 | `[经度, 纬度]`，Web 墨卡托视图 |
| `{ type: 'cartesian' }` | 绘制室内平面图、展位图或其他本地坐标数据 | `[x, y]`，X 向右、Y 向上 |
| `{ type: 'globe' }` | 查看洲际路线或全球分布 | `[经度, 纬度]`，投影到球面 |
| 底图工厂或已有实例 | 叠加在已有的街道、影像或地形底图上 | 采用底图 SDK 的坐标约定 |
| 自定义 `CameraProvider` | 将 L7 与已有的相机状态同步 | 由提供者决定，默认使用 Web 墨卡托 |

三种内置视图都接受 `center`、`zoom`、`bearing` 和 `pitch`，支持拖动和滚轮缩放。`none` 默认以 `[0, 0]` 为中心，缩放级别为 `3`。`cartesian` 和 `globe` 的默认缩放级别为 `0`。

## 设置无底图背景色

`none` 的画布默认透明。设置 `backgroundColor` 可为画布填色，颜色支持十六进制或 0–1 的 RGBA 元组，导出的 PNG 也会保留该颜色。只想修改页面底色时，仍可用容器 CSS；CSS 背景不会被导出。

```javascript
const map = new Map({ container: 'map', map: { type: 'none', backgroundColor: '#20242b' } });
```

## 用平面坐标绘制室内图

```javascript
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'cartesian', maxBounds: [[0, 0], [600, 400]], metersPerUnit: 0.02 },
});

await map.ready;
map.fitBounds([[0, 0], [600, 400]], { padding: 24 });
```

[GeoJSON 叠加图层](/documentation/data/)使用 `[x, y]` 坐标。`zoom: 0` 时一个世界单位对应一个 CSS 像素，每增加一级缩放，屏幕尺寸翻倍。负缩放可以取景更大的平面图。

用 `bitmap` 图层及其 `bounds: [minX, minY, maxX, maxY]` 放置平面图，图片像素尺寸和世界范围可以独立设置。图片左上角原点的标注 `[u, v]` 可以按 `[minX + u / width * (maxX - minX), maxY - v / height * (maxY - minY)]` 转换到世界坐标。用 `fitBounds` 取景，用 `maxBounds` 限制相机中心的移动范围。

省略 `metersPerUnit` 时使用本地单位。设置正数后可显示物理比例尺，并将图层以米为单位的高度和偏移换算为世界单位。迁移 V2 SIMPLE 数据时可以直接传入原始 XY，并用 `fitBounds` 恢复取景。现有地理 XYZ、MVT、DEM 瓦片网格需要地理视图。

## 固定经度范围

`none` 默认把经度投影到离视图中心最近的世界副本，便于跨越 ±180°。若要画一张固定世界范围的地图，设置 `wrapLongitude: false`，并在日期变更线处拆分跨线几何。此选项用于 `none`。

```javascript
const map = new Map({ container: 'map', map: { type: 'none', wrapLongitude: false } });
```

独立视图支持左键或单指拖动平移，右键或 Ctrl＋左键拖动旋转和倾斜，滚轮和双击缩放。触屏上可以双指捏合或扭转、双指平行上下滑动倾斜，也可以双击缩放。

在内置 `globe` 视图中，按住 Shift 并用左键拖动，可以移动地球在画布上的位置。用 `map: { type: 'globe', globeOffset: [120, 0] }` 设置初始偏移，或用 `map.setCamera({ globeOffset: [0, 0] })` 回到画布中心。偏移以 CSS 像素计，向右、向下为正。将 `dragPan` 设为 `false` 可禁用这项拖动手势。

在 `map` 配置中设 `interactive: false` 可关闭全部手势。也可分别将 `dragPan`、`dragRotate`、`scrollZoom`、`doubleClickZoom`、`touchZoomRotate`、`touchPitch` 设为 `false`。`doubleClickZoom` 同时控制鼠标双击和触屏双击。

在可滚动页面中设置 `cooperativeGestures: true`，普通滚轮和单指滑动会交给页面。地图滚轮缩放需要按住 Ctrl 或 ⌘，触屏拖动地图时使用双指。自定义播放面板等覆盖在地图上的界面可添加 `data-l7-no-gesture`，将面板事件与地图手势隔离。

需要道路和地名时，继续看[接入底图服务](/documentation/basemaps/providers/)。设置初始视野、将点位换算成像素，参见[相机与坐标转换](/documentation/basemaps/camera/)。

对应的在线示例见[平面坐标系](/examples/floor-plan/)和[从卫星地球飞到霞慕尼](/examples/globe-to-city/)。
