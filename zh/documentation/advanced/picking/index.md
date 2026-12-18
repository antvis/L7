# 拾取与图层交互

拾取是根据屏幕位置找出用户指向的要素。支持拾取的图层可通过 `onClick`、`onHover` 将命中信息交给应用。

## 直接启用悬停提示和单选

在地图上配置 `tooltip` 返回悬停提示文本。图层启用 `pickable: true`，用 `hover` 或 `selection` 设置高亮。提示和两种高亮可独立配置。

```javascript
const map = new Map({
  container: 'map',
  tooltip: ({ layer, properties }) => layer.id === 'districts' ? String(properties?.name ?? '') : null,
});

await map.addLayer({
  id: 'districts', type: 'polygon', data: districts, pickable: true,
  hover: { fill: '#f6d5a5' },
  selection: { fill: '#ffb347', stroke: '#994a12' },
});
```

移出要素后隐藏提示并清除悬停高亮。再次点击选中要素或点击空白处会取消选中；点击其他图层时也会清除原图层的选中。点、线、弧线和面图层在 `setData()` 或 `updateLayer()` 后仍可拾取、仍配置 `selection` 且要素显式 ID 未变时，会保留选中。相机移动或投影切换时，即使鼠标静止，引擎也会重新判断悬停命中。

## 点击点位显示名称

下面复用[表格转 GeoJSON](https://l7.antv.vision/zh/documentation/data/geojson/index.md)中的 `points`。先建一个隐藏的弹窗，点击要素时更新同一个弹窗。

```javascript
await map.addComponent({
  id: 'details',
  type: 'popup',
  coordinates: [0, 0],
  content: '',
  visible: false,
  offsetY: -10,
});

await map.addLayer({
  id: 'clickable-places',
  type: 'point',
  data: points,
  radius: 9,
  fill: '#1677ff',
  onClick: ({ featureIndex, properties }) => {
    const coordinates = points.features[featureIndex].geometry.coordinates;
    void map.updateComponent('details', {
      coordinates,
      content: String(properties?.name ?? '未命名'),
      visible: true,
    }).catch(console.error);
  },
});
```

提供 `onClick` 或 `onHover` 时，支持拾取的图层默认启用拾取。`pickable: false` 可显式关闭。`onHover` 在进入新要素时拿到 `PickInfo`，离开原要素时收到 `null`，适合更新提示文字或表格选中项。

## 读取命中结果

`PickInfo` 包含 `layer`、`featureIndex`、物理像素位置 `x` / `y`、CSS 像素 `pixel`、地图坐标 `coordinate`，以及可为空的 `properties`。球面外没有交点时，`coordinate` 为 `null`。对上例的点图层，可以用 `featureIndex` 找回原始点。聚类、网格、蜂窝和 MVT 的索引则对应各自的渲染数据，业务属性请从 `properties` 读取。

L7 按叠放顺序从顶层向下查找。`zIndex` 越大越先检查，同值时先检查后添加的图层。不可见、不可拾取或被遮罩裁掉的内容会跳过。点击空白处时，地图级 `onClick` 回调收到 `pickInfo: null`。需要自定义鼠标移动行为时，可提供 `onPointerMove`，即使指针仍在同一要素内也会收到更新。试试[点击机场查看属性](https://l7.antv.vision/zh/examples/pick-airport-click/)。

轨迹图层按最近一次绘制的尾迹拾取。对 `model` 启用拾取时，命中依据是模型网格的包围盒，返回 `featureIndex: 0`。对 `point-cloud` 启用拾取时，返回当前绘制的命中点在输入数据中的原始索引。

## 手动拾取

没有注册回调也可手动拾取。添加图层时设 `pickable: true`。由于 `map.project()` 返回 CSS 像素，传给 `map.pick()` 前要乘设备像素比。

```javascript
await map.ready;
const pixel = map.project([120.148, 30.249]);

if (pixel) {
  const dpr = window.devicePixelRatio || 1;
  const info = map.pick([pixel[0] * dpr, pixel[1] * dpr]);
  console.log(info?.properties);
}
```

更多坐标约定见[相机与坐标转换](https://l7.antv.vision/zh/documentation/map/index.md#project)，弹窗更新见[弹窗配置](https://l7.antv.vision/zh/documentation/components/configuration/index.md#popup)。
